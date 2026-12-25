# The recipes of modules' CI. They run from the repository's root in the toolchain
# stage of .devcontainer/Dockerfile, by spec's tools/toolchain/toolchain.sh in ci.yml and the same
# way in the devcontainer. Every recipe is bash; its tests are in test/, run by `just test`, and some
# of them test content: answer-options.test.mjs the answer options of each task,
# module-page.test.mjs what the page of a module shows,
# areas.test.mjs the format version of every module and course and the area of each skill,
# kept-rings.test.mjs the rings a grade 3 lesson keeps from step to step, and
# reading-list.test.mjs the reading lists in the packages.
#
# The calls of module-kit follow the forms of its CLI:
#
#   module-kit check <module>
#   module-kit check-course <course>
#   module-kit build <module> <folder>
#   module-kit index (--previous <module-index.json> | --first) --tag vX.Y.Z
#       (--withdrawals <withdrawals.yaml> | --no-withdrawals)
#       (--withdrawn-tasks <withdrawn-tasks.yaml> | --no-withdrawn-tasks)
#       (--courses <folder> | --no-courses)
#       (--withdrawn-bundles <withdrawn-bundles.json> | --no-withdrawn-bundles)
#       --out <file> <package folder>...
#   module-kit diff [--json] (--index <module-index.json> | --first) [--published <package folder>]... <module>
#
# where check-course's <course> is a course file; build's folder does not exist or is empty;
# index's --out does not exist yet, its flags come before its packages, folders that build wrote,
# with device/, its --courses folder holds course files named <name>.yaml alone, and of each pair
# exactly one is given;
# diff's <module> is a module's folder or a package that build wrote, its --index an index that
# release-verify has accepted, and each --published a package as files, without device/, which diff
# finds by the digest of its inventory.json and checks by the chain of digests. Any other call is a
# usage error with the status 2. Every command exits with 0 when it accepts, 1 when the format
# refuses its input, with the ID of each rule broken, and 2 when it could not do its work.
# test/modules-check.test.mjs and test/published.test.mjs hold check, build and diff to these
# forms, test/courses.test.mjs check-course, and test/release-files.test.mjs index.

# The published versions are the index of the newest release of modules, after release-verify, and
# the package of each version of every module, withdrawn ones too, from the release its entry names.
# Before the first release every version is a first one, which _published says by a file of its
# own, so that nothing skips the comparison unsaid. With no module the network is not
# asked. A failure to read the published versions gives 2: the modules were not compared, not
# refused.
# Check the tree of modules/ and every module in it with module-kit, against its published versions.
modules-check:
    #!/usr/bin/env bash
    set -euo pipefail
    shopt -s nullglob dotglob
    entries=(modules/*)
    if { [ ! -e modules ] && [ ! -L modules ]; } || { [ -d modules ] && [ ! -L modules ] && [ "${#entries[@]}" -eq 0 ]; }; then
        if [ -e courses ] || [ -L courses ]; then
            echo "courses/: a course names modules of modules/, which holds none" >&2
            exit 1
        fi
        echo "modules/: no modules yet"
        exit 0
    fi
    published=$(mktemp -d)
    trap 'rm -rf "$published"' EXIT
    if ! {{quote(just_executable())}} _published "${published}/published"; then
        echo "modules-check: the published versions of the modules cannot be read, so nothing is compared" >&2
        exit 2
    fi
    # The gates of widget kinds and of translations run here, and not in _modules-check: they install
    # the packages of the lock file, and release-files, which runs _modules-check, builds with no
    # network.
    status=0
    {{quote(just_executable())}} _modules-check "${published}/published" || status=$?
    widgets=(modules/*/widgets)
    if [ "$status" -eq 0 ] && [ "${#widgets[@]}" -gt 0 ]; then
        {{quote(just_executable())}} widgets-check || status=$?
    fi
    if [ "$status" -eq 0 ]; then
        {{quote(just_executable())}} translations-check || status=$?
    fi
    exit "$status"

# What modules-check compares with, written into a new folder: module-index.json of the newest
# release, accepted by release-verify, and packages/sha256-<hex>/ for each version its entries name
# for the modules of modules/, or for the folders of it named alone; or the file first when modules
# has no release yet. Each archive comes from the entry's public address, and _unpack takes only the
# package's three files out of it.
[private]
[positional-arguments]
_published dir *names:
    #!/usr/bin/env bash
    set -euo pipefail
    dir=$1
    shift
    if [ -e "$dir" ] || [ -L "$dir" ]; then
        echo "_published: ${dir} is there already; the published versions go into a new folder" >&2
        exit 2
    fi
    mkdir "$dir"
    releases=https://github.com/altnovatrail/modules/releases/download
    tag=$({{quote(just_executable())}} _newest-release "${dir}/module-index.json")
    if [ -z "$tag" ]; then
        echo "modules has no release yet, so every version is a first one" > "${dir}/first"
        echo "_published: modules has no release yet; every version is a first one"
        exit 0
    fi
    {{quote(just_executable())}} _fetch "${releases}/${tag}/module-index.json.sigstore.json" "${dir}/module-index.json.sigstore.json"
    {{quote(just_executable())}} -f spec/justfile release-verify modules "$tag" "${dir}/module-index.json"
    rm "${dir}/module-index.json.sigstore.json"
    mkdir "${dir}/archives" "${dir}/packages"
    shopt -s nullglob
    paths=(modules/*/)
    if [ "$#" -gt 0 ]; then paths=("${@/#/modules/}"); fi
    for path in "${paths[@]}"; do
        name=$(basename "$path")
        if [ -L "${path%/}" ] || [[ "$name" == .* ]]; then
            continue
        fi
        entries=$({{quote(just_executable())}} _entries "${dir}/module-index.json" "novatrail/${name}")
        while read -r version release digest; do
            if [ -z "$version" ]; then continue; fi
            archive="${digest/:/-}.tar.gz"
            {{quote(just_executable())}} _fetch "${releases}/${release}/${archive}" "${dir}/archives/${archive}"
            {{quote(just_executable())}} _unpack "${dir}/archives/${archive}" "${dir}/packages/${digest/:/-}"
            echo "_published: novatrail/${name} ${version}, ${digest}, from ${release}"
        done <<< "$entries"
    done
    rm -rf "${dir}/archives"

# The tag of the newest release of modules, printed, its module-index.json written into the new
# file index; nothing printed and no file when there is no release yet. The releases are the tags
# vX.Y.Z of git ls-remote, read with no token and none of the caller's git settings: only a release
# sets a tag v*, and a ruleset keeps them. A tag whose index answers 404 is a release that did
# not come out and can be neither moved nor deleted, so it is named on stderr and passed over. Any
# other failure to read gives 2 rather than pass for no release. The index is not verified here:
# whoever reads more of it than that it is there runs release-verify on it.
[private]
_newest-release index:
    #!/usr/bin/env bash
    set -euo pipefail
    index={{quote(index)}}
    if [ -e "$index" ] || [ -L "$index" ]; then
        echo "_newest-release: ${index} is there already; the index goes into a new file" >&2
        exit 2
    fi
    if ! lines=$(GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1 GIT_TERMINAL_PROMPT=0 \
        git ls-remote --tags --refs https://github.com/altnovatrail/modules 'refs/tags/v*'); then
        echo "_newest-release: the tags of modules cannot be read" >&2
        exit 2
    fi
    releases=https://github.com/altnovatrail/modules/releases/download
    while read -r candidate; do
        if [ -z "$candidate" ]; then continue; fi
        status=0
        {{quote(just_executable())}} _fetch "${releases}/${candidate}/module-index.json" "$index" || status=$?
        if [ "$status" -eq 0 ]; then
            echo "$candidate"
            exit 0
        fi
        if [ "$status" -eq 1 ]; then
            echo "_newest-release: the tag ${candidate} has no module-index.json: its release did not come out, and the tag below it is taken" >&2
            continue
        fi
        exit 2
    done <<< "$({{quote(just_executable())}} _release-tags <<< "$lines")"

# The entries of a module in an index, a line each: its version, the release that holds its package
# and the package's digest, withdrawn versions too. A release that is no tag vX.Y.Z or a digest that
# is no sha256 gives no address, and is refused, as is an index whose modules is no object.
[private]
_entries index id:
    #!/usr/bin/env bash
    set -euo pipefail
    index={{quote(index)}}
    id={{quote(id)}}
    if ! jq -e '.modules | type == "object"' "$index" > /dev/null; then
        echo "_entries: ${index} holds no object modules, so it is no index" >&2
        exit 2
    fi
    entries=$(jq -r --arg id "$id" \
        '.modules[$id] // {} | to_entries[] | "\(.key) \(.value.release) \(.value.package_digest)"' "$index")
    while read -r version release digest; do
        if [ -z "$version" ]; then continue; fi
        if ! [[ "$release" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ && "$digest" =~ ^sha256:[0-9a-f]{64}$ ]]; then
            echo "_entries: ${id} ${version} names the release ${release} and the package ${digest}, which give no address" >&2
            exit 2
        fi
        echo "${version} ${release} ${digest}"
    done <<< "$entries"

# The tags vX.Y.Z among the lines of git ls-remote on stdin, newest first by the numbers of their
# parts, or nothing when there is none. Other tags are not releases of modules and are left out.
[private]
_release-tags:
    #!/usr/bin/env bash
    set -euo pipefail
    sed -n 's|^[0-9a-f]*\trefs/tags/||p' \
        | { grep -E '^v(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$' || true; } \
        | sort -t . -k 1.2,1nr -k 2,2nr -k 3,3nr

# A file of a release, from its public address, with no token: https alone, redirects too, and every
# transfer retried, as the Dockerfile's fetch does. The status is 0 when the file came, 1 when the
# address answers 404 — the release holds no such file —, and 2 for any other failure.
[private]
_fetch url out:
    #!/usr/bin/env bash
    set -euo pipefail
    url={{quote(url)}}
    out={{quote(out)}}
    code=$(curl -sSL --proto "=https" --proto-redir "=https" --retry 3 --retry-all-errors \
        -w '%{http_code}' -o "$out" "$url") || {
        echo "_fetch: ${url} cannot be read" >&2
        rm -f "$out"
        exit 2
    }
    case "$code" in
        200) ;;
        404)
            rm -f "$out"
            echo "_fetch: ${url} answers 404" >&2
            exit 1
            ;;
        *)
            rm -f "$out"
            echo "_fetch: ${url} answers ${code}" >&2
            exit 2
            ;;
    esac

# The package of a release's archive as diff reads it, in a new folder: inventory.json, server.json
# and device.json, each once and a regular file, with or without ./ before its name, and nothing
# else — not device/, which diff does not read. An archive that holds a link, a special file, an
# absolute path or a path through .. is refused whole, before anything comes out of it. The digests
# are diff's to check: it finds a package by the digest of its inventory.json and refuses a broken
# chain.
[private]
_unpack archive dir:
    #!/usr/bin/env bash
    set -euo pipefail
    archive={{quote(archive)}}
    dir={{quote(dir)}}
    if [ -e "$dir" ] || [ -L "$dir" ]; then
        echo "_unpack: ${dir} is there already; a package goes into a new folder" >&2
        exit 2
    fi
    if ! names=$(tar --quoting-style=escape -tzf "$archive") \
        || ! listing=$(tar --quoting-style=escape -tvzf "$archive"); then
        echo "_unpack: ${archive} is no gzip tar archive that can be read" >&2
        exit 2
    fi
    if [ -z "$names" ]; then
        names=()
        types=()
    else
        mapfile -t names <<< "$names"
        mapfile -t types < <(cut -c1 <<< "$listing")
    fi
    if [ "${#names[@]}" -ne "${#types[@]}" ]; then
        echo "_unpack: ${archive}: the listing of its entries does not add up" >&2
        exit 2
    fi
    declare -A member=()
    for i in "${!names[@]}"; do
        name=${names[$i]}
        case "${types[$i]}" in
            -|d) ;;
            *)
                echo "_unpack: ${archive} holds ${name}, a link or a special file" >&2
                exit 2
                ;;
        esac
        if [[ "$name" == /* || "/${name}/" == */../* ]]; then
            echo "_unpack: ${archive} holds ${name}, a path outside its folder" >&2
            exit 2
        fi
        file=${name#./}
        case "$file" in
            inventory.json|server.json|device.json)
                if [ -n "${member[$file]:-}" ]; then
                    echo "_unpack: ${archive} holds ${file} twice" >&2
                    exit 2
                fi
                member[$file]=$name
                ;;
        esac
    done
    for file in inventory.json server.json device.json; do
        if [ -z "${member[$file]:-}" ]; then
            echo "_unpack: ${archive} holds no ${file} at its root" >&2
            exit 2
        fi
    done
    mkdir -p "$dir"
    tar -xzf "$archive" -C "$dir" --no-same-owner --no-same-permissions -- \
        "${member[inventory.json]}" "${member[server.json]}" "${member[device.json]}"
    for file in inventory.json server.json device.json; do
        if [ -L "${dir}/${file}" ] || [ ! -f "${dir}/${file}" ]; then
            echo "_unpack: ${file} of ${archive} is no regular file" >&2
            exit 2
        fi
    done

# modules/ holds module folders alone: no other file, nothing named with a dot, no link. Each
# folder is checked and built, its package's ID must be novatrail/<folder>, and module-kit diff
# compares the package with the published versions in the folder _published wrote: --index and the
# packages of the module's entries, or --first, exactly one of the two. Every module is checked, not
# only the changed ones, and a refusal of one does not stop the rest; the status is the highest of
# what failed — 1 for the tree, a refusal or an ID other than novatrail/<folder>, 2 when
# module-kit could not do its work — so that diff's status is the job's. git holds no empty
# folder, so no modules/ is the tree with no module. The module-kit on the PATH must be the one
# MODULE_KIT_VERSION of the Dockerfile pins: a container not rebuilt after a raise of it would
# check with another CLI than CI's.
# courses/, when it is there, holds course files alone, each <name>.yaml, regular, not named with a
# dot, and each passes module-kit check-course; with no module in modules/ it is refused, since a
# course names modules. Once every module and course file passes, each
# course is tried in a module index of the packages built here, with that course alone, so that its
# ID must be novatrail/<name> and the index rules that read the tree — every module of the course in
# it, no course ID a module's — hold before a merge, not first in the release. Against a published
# index, all the courses are tried in an index built on it too: a course changed at a version it
# published, or a version not above its published ones, is refused here as the release would refuse
# it. So are withdrawals.yaml and withdrawn-tasks.yaml, whose versions only that index names; and
# since module-kit has at hand only the packages of modules/, each published version is held here to
# the tasks withdrawn from it: its package holds them. With --first neither file is read: that is
# release-files, whose own index takes them, on a commit CI has checked. A trial index names the tag
# v0.0.0 and is thrown away.
[private]
_modules-check published:
    #!/usr/bin/env bash
    set -euo pipefail
    if [ ! -d {{quote(published)}} ]; then
        echo "_modules-check: "{{quote(published)}}" is no folder of the published versions" >&2
        exit 2
    fi
    published=$(cd {{quote(published)}} && pwd)
    if [ -f "${published}/first" ] && [ ! -e "${published}/module-index.json" ]; then
        compare=(--first)
    elif [ -f "${published}/module-index.json" ] && [ ! -e "${published}/first" ]; then
        compare=(--index "${published}/module-index.json")
    else
        echo "_modules-check: ${published} holds neither module-index.json alone nor first alone: what to compare with is unsaid" >&2
        exit 2
    fi
    if [ ! -e modules ] && [ ! -L modules ]; then
        if [ -e courses ] || [ -L courses ]; then
            echo "courses/: a course names modules of modules/, which holds none" >&2
            exit 1
        fi
        echo "modules/: no modules yet"
        exit 0
    fi
    if [ -L modules ] || [ ! -d modules ]; then
        echo "modules: not a folder; it holds the folders of the modules" >&2
        exit 1
    fi
    packages=$(mktemp -d)
    trials=$(mktemp -d)
    trap 'rm -rf "$packages" "$trials"' EXIT
    shopt -s nullglob dotglob
    entries=(modules/*)
    if [ "${#entries[@]}" -eq 0 ]; then
        if [ -e courses ] || [ -L courses ]; then
            echo "courses/: a course names modules of modules/, which holds none" >&2
            exit 1
        fi
        echo "modules/: no modules yet"
        exit 0
    fi
    pinned=$({{quote(just_executable())}} _dockerfile-arg .devcontainer/Dockerfile MODULE_KIT_VERSION)
    if ! version=$(module-kit --version | sed -n 1p); then
        echo "modules-check: module-kit cannot be run; the stage toolchain-core installs it" >&2
        exit 2
    fi
    if [ "$version" != "module-kit ${pinned}" ]; then
        echo "modules-check: the module-kit on the PATH says \"${version}\", and .devcontainer/Dockerfile pins module-kit ${pinned}: rebuild the container" >&2
        exit 1
    fi
    if [ -f widgets/withdrawn-bundles.json ]; then
        bundles=(--withdrawn-bundles widgets/withdrawn-bundles.json)
    else
        bundles=(--no-withdrawn-bundles)
    fi
    worst=0
    fail() {
        if [ "$1" -gt "$worst" ]; then worst=$1; fi
    }
    # What a person does about a withdrawn task in a new version, when the output of module-kit in
    # the file given names the rule: its message says which task and version, not where a task lies.
    mend() {
        if grep -q 'module-index\.tasks-not-withdrawn' "$1"; then
            echo "modules/: a withdrawn task does not come back under its ID. Take it out of the module: a task of a source by the verdict drop in sources/<module>/review/<topic>.json and just tasks build <module>, one written by hand by deleting its file; then take its ID out of the lessons, the manifest's examples and the translations. The mended task is a new one, under a new ID" >&2
        fi
    }
    for path in "${entries[@]}"; do
        name=${path#modules/}
        if [[ "$name" == .* ]]; then
            echo "${path}: modules/ holds the folders of the modules alone, and nothing named with a dot" >&2
            fail 1
            continue
        fi
        if [ -L "$path" ] || [ ! -d "$path" ]; then
            echo "${path}: not a folder; modules/ holds the folders of the modules alone" >&2
            fail 1
            continue
        fi
        status=0
        module-kit check "$path" || status=$?
        if [ "$status" -ne 0 ]; then
            fail "$status"
            continue
        fi
        module-kit build "$path" "${packages}/${name}" || status=$?
        if [ "$status" -ne 0 ]; then
            fail "$status"
            continue
        fi
        if ! id=$(jq -er '.id | strings' "${packages}/${name}/inventory.json"); then
            echo "${path}: the package module-kit built names no ID in its inventory.json" >&2
            fail 2
            continue
        fi
        if [ "$id" != "novatrail/${name}" ]; then
            echo "${path}: the module's ID is ${id}, and the module in modules/${name}/ is novatrail/${name}" >&2
            fail 1
            continue
        fi
        args=("${compare[@]}")
        if [ "${compare[0]}" = --index ]; then
            if ! entries=$({{quote(just_executable())}} _entries "${compare[1]}" "$id"); then
                exit 2
            fi
            while read -r _ _ digest; do
                folder="${published}/packages/${digest/:/-}"
                if [ -n "$digest" ] && [ -d "$folder" ]; then
                    args+=(--published "$folder")
                fi
            done <<< "$entries"
        fi
        status=0
        module-kit diff "${args[@]}" "${packages}/${name}" > "${trials}/diff.out" || status=$?
        cat "${trials}/diff.out"
        if [ "$status" -ne 0 ]; then
            mend "${trials}/diff.out"
            fail "$status"
        fi
    done
    if [ -L courses ] || { [ -e courses ] && [ ! -d courses ]; }; then
        echo "courses: not a folder; it holds the course files" >&2
        fail 1
        exit "$worst"
    fi
    courses=()
    for path in courses/*; do
        name=${path#courses/}
        if [[ "$name" == .* ]] || [[ "$name" != *.yaml ]] || [ -L "$path" ] || [ ! -f "$path" ]; then
            echo "${path}: courses/ holds the course files alone, each a file <name>.yaml, and nothing named with a dot" >&2
            fail 1
            continue
        fi
        status=0
        module-kit check-course "$path" || status=$?
        if [ "$status" -ne 0 ]; then
            fail "$status"
            continue
        fi
        courses+=("$path")
    done
    files=(courses/*)
    if [ "$worst" -ne 0 ] && [ "${#files[@]}" -gt 0 ]; then
        echo "courses/: no course is tried in a module index, since a module or a course file is refused" >&2
    fi
    if [ "$worst" -ne 0 ]; then
        exit "$worst"
    fi
    built=("${packages}"/*)
    for path in "${courses[@]}"; do
        name=${path#courses/}
        name=${name%.yaml}
        one="${trials}/${name}"
        mkdir -p "${one}/courses"
        cp "$path" "${one}/courses/"
        status=0
        module-kit index --first --tag v0.0.0 --no-withdrawals --no-withdrawn-tasks "${bundles[@]}" --courses "${one}/courses" \
            --out "${one}/module-index.json" "${built[@]}" > "${one}/index.out" || status=$?
        if [ "$status" -ne 0 ]; then
            cat "${one}/index.out"
            echo "${path}: the course does not stand in a module index of the modules of modules/" >&2
            fail "$status"
            continue
        fi
        if ! id=$(jq -er '.courses | keys | select(length == 1) | .[0]' "${one}/module-index.json"); then
            echo "${path}: the trial index module-kit built names no one course" >&2
            fail 2
            continue
        fi
        if [ "$id" != "novatrail/${name}" ]; then
            echo "${path}: the course's ID is ${id}, and the course in courses/${name}.yaml is novatrail/${name}" >&2
            fail 1
            continue
        fi
        echo "${path}: ${id} stands in a module index of the modules of modules/"
    done
    if [ "$worst" -ne 0 ] || [ "${compare[0]}" != --index ]; then
        exit "$worst"
    fi
    if ! listed=$({{quote(just_executable())}} _withdrawal-args); then
        exit 2
    fi
    mapfile -t withdrawn <<< "$listed"
    tried=()
    in_index=(--no-courses)
    if [ "${#courses[@]}" -gt 0 ]; then
        tried+=("courses/: the courses")
        in_index=(--courses courses)
    fi
    if [ -f withdrawals.yaml ]; then tried+=("withdrawals.yaml: the withdrawals"); fi
    if [ -f withdrawn-tasks.yaml ]; then tried+=("withdrawn-tasks.yaml: the withdrawn tasks"); fi
    if [ "${#tried[@]}" -eq 0 ]; then
        exit "$worst"
    fi
    status=0
    module-kit index --previous "${compare[1]}" --tag v0.0.0 "${withdrawn[@]}" "${bundles[@]}" "${in_index[@]}" \
        --out "${trials}/module-index.json" "${built[@]}" > "${trials}/index.out" || status=$?
    if [ "$status" -ne 0 ]; then
        cat "${trials}/index.out"
        printf '%s do not stand in a module index built on the published one\n' "${tried[@]}" >&2
        mend "${trials}/index.out"
        fail "$status"
        exit "$worst"
    fi
    if [ -f withdrawn-tasks.yaml ]; then
        if ! rows=$(jq -r '.modules | to_entries[] | .key as $id | .value | to_entries[] | select(.value.withdrawn_tasks)
            | "\($id) \(.key) \(.value.package_digest) \(.value.withdrawn_tasks | keys | tojson)"' "${trials}/module-index.json"); then
            exit 2
        fi
        while read -r id version digest tasks; do
            if [ -z "$id" ]; then continue; fi
            if ! missing=$({{quote(just_executable())}} _tasks-missing "${published}/packages/${digest/:/-}" "$tasks"); then
                echo "withdrawn-tasks.yaml: the tasks of ${id} ${version} cannot be read" >&2
                fail 2
            elif [ -n "$missing" ]; then
                echo "withdrawn-tasks.yaml: ${id} ${version} holds no task ${missing//$'\n'/, }: name the versions that hold the task, by its ID in them" >&2
                fail 1
            fi
        done <<< "$rows"
    fi
    if [ "$worst" -eq 0 ]; then
        printf '%s stand in a module index built on the published one\n' "${tried[@]}"
    fi
    exit "$worst"

# What module-kit index is told the release withdraws, an argument a line: withdrawals.yaml, the
# versions, and withdrawn-tasks.yaml, the tasks of versions that stay. The format gives neither list
# an empty form, so there is no file while nothing is withdrawn, and the flag --no-… says so. Anything
# but a regular file by either name gives 2.
[private]
_withdrawal-args:
    #!/usr/bin/env bash
    set -euo pipefail
    args=()
    for name in withdrawals withdrawn-tasks; do
        file="${name}.yaml"
        if [ -L "$file" ] || { [ -e "$file" ] && [ ! -f "$file" ]; }; then
            echo "${file} is no regular file" >&2
            exit 2
        elif [ -f "$file" ]; then
            args+=("--${name}" "$file")
        else
            args+=("--no-${name}")
        fi
    done
    printf '%s\n' "${args[@]}"

# Which of tasks, a JSON array of IDs, the package in the folder package does not hold, an ID a line.
# The tasks stand by their IDs in tasks of server.json in every version of the format, so a package of
# an earlier one is read too. A package that is not there or cannot be read gives 2.
[private]
_tasks-missing package tasks:
    #!/usr/bin/env bash
    set -euo pipefail
    package={{quote(package)}}
    if ! jq -r --argjson named {{quote(tasks)}} '($named - (.tasks // {} | keys))[]' "${package}/server.json"; then
        echo "_tasks-missing: ${package} is no package whose tasks can be read" >&2
        exit 2
    fi

# The record of a stop: the operator's command stops the task in api at once, and this file carries
# the withdrawal into the index of the next release, for good. module is a folder of modules/, and
# task the ID of its task, a template's for all its instances; reason is one of the format's:
# wrong_key, when the verdicts are wrong, whatever else is, answer_leak or unsuitable_content. The
# versions are the published ones whose task has the fault, or, with none named, every published
# version that holds the task; each is held to its package, downloaded and verified as modules-check
# does. A version not published is refused: the module drops the task before it comes out.
# Withdraw a task of published versions: adds it to withdrawn-tasks.yaml for the next release.
[positional-arguments]
withdraw-task module task reason *versions:
    #!/usr/bin/env bash
    set -euo pipefail
    module=$1 task=$2 reason=$3
    if [[ "$module" == */* || "$module" == .* ]] || [ ! -d "modules/${module}" ]; then
        echo "withdraw-task: modules/ holds no module ${module}; the module is a folder of it, as olympiad-tasks-1" >&2
        exit 2
    fi
    if ! [[ "$task" =~ ^[a-z][a-z0-9]*(-[a-z0-9]+)*$ ]]; then
        echo "withdraw-task: ${task} is no ID of a task" >&2
        exit 2
    fi
    if ! reasons=$(jq -er '.["$defs"].task_withdrawal_reason.enum | join(", ")' spec/format/schemas/module-index.schema.json); then
        echo "withdraw-task: the reasons cannot be read from the format in spec/" >&2
        exit 2
    fi
    if [[ ", ${reasons}, " != *", ${reason}, "* ]]; then
        echo "withdraw-task: the reason is one of ${reasons}, not ${reason}" >&2
        exit 2
    fi
    for version in "${@:4}"; do
        if ! [[ "$version" =~ ^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$ ]]; then
            echo "withdraw-task: a version is X.Y.Z, as 8.0.0, not ${version}" >&2
            exit 2
        fi
    done
    work=$(mktemp -d)
    trap 'rm -rf "$work"' EXIT
    if ! {{quote(just_executable())}} _published "${work}/published" "$module"; then
        echo "withdraw-task: the published versions of ${module} cannot be read, so nothing is withdrawn" >&2
        exit 2
    fi
    {{quote(just_executable())}} _withdraw-task "${work}/published" "$@"

# withdraw-task against the published versions in the folder _published wrote. The file is written
# whole, sorted by module, version and task, in one layout: comments first, then each version in
# quotes and each task on a line of its own. A file in another layout is refused rather than read
# wrong or rewritten without what stood in it. Nothing is written unless every version passes: 1 for a
# version not published or without the task, for a task withdrawn already for another reason, which a
# withdrawal keeps, and for a file in another layout.
[private]
[positional-arguments]
_withdraw-task published module task reason *versions:
    #!/usr/bin/env bash
    set -euo pipefail
    published=$1 id="novatrail/$2" task=$3 reason=$4
    shift 4
    file=withdrawn-tasks.yaml
    {{quote(just_executable())}} _withdrawal-args > /dev/null
    if [ ! -f "${published}/module-index.json" ]; then
        echo "withdraw-task: modules has no release yet, so no version of ${id} is published" >&2
        exit 1
    fi
    if ! entries=$({{quote(just_executable())}} _entries "${published}/module-index.json" "$id"); then
        exit 2
    fi
    declare -A held=()
    while read -r version _ digest; do
        if [ -z "$version" ]; then continue; fi
        if ! missing=$({{quote(just_executable())}} _tasks-missing "${published}/packages/${digest/:/-}" "[\"${task}\"]"); then
            exit 2
        fi
        if [ -z "$missing" ]; then held[$version]=yes; else held[$version]=no; fi
    done <<< "$entries"
    versions=("$@")
    if [ "$#" -eq 0 ]; then
        for version in "${!held[@]}"; do
            if [ "${held[$version]}" = yes ]; then versions+=("$version"); fi
        done
    fi
    if [ "${#versions[@]}" -eq 0 ]; then
        echo "withdraw-task: no published version of ${id} holds a task ${task}" >&2
        exit 1
    fi
    rows=""
    if [ -f "$file" ]; then
        if ! rows=$(awk '
            /^#/ && module == "" { next }
            /^novatrail\/[a-z][a-z0-9-]*:$/ { module = substr($0, 1, length($0) - 1); version = ""; next }
            /^  "[0-9]+\.[0-9]+\.[0-9]+":$/ && module != "" { version = substr($0, 4, length($0) - 5); next }
            /^    [a-z][a-z0-9-]*: [a-z_]+$/ && version != "" { print module, version, substr($1, 1, length($1) - 1), $2; next }
            { print "withdrawn-tasks.yaml: line " NR " is not in the layout withdraw-task writes: " $0 > "/dev/stderr"; exit 1 }
        ' "$file"); then
            echo "withdraw-task: ${file} is left as it was; put it in the layout, or add the task by hand" >&2
            exit 1
        fi
    fi
    worst=0
    added=()
    for version in $(printf '%s\n' "${versions[@]}" | LC_ALL=C sort -u -V); do
        if [ "${held[$version]:-}" != yes ]; then
            if [ -z "${held[$version]:-}" ]; then
                echo "withdraw-task: ${id} ${version} is not published: a version still to come drops the task instead" >&2
            else
                echo "withdraw-task: ${id} ${version} holds no task ${task}" >&2
            fi
            worst=1
            continue
        fi
        before=$(awk -v id="$id" -v v="$version" -v t="$task" '$1 == id && $2 == v && $3 == t { print $4 }' <<< "$rows")
        listed=$before
        if [ -z "$before" ]; then
            before=$(jq -r --arg id "$id" --arg v "$version" --arg t "$task" '.modules[$id][$v].withdrawn_tasks[$t] // ""' "${published}/module-index.json")
        fi
        if [ -n "$before" ] && [ "$before" != "$reason" ]; then
            echo "withdraw-task: ${id} ${version}: the task ${task} is withdrawn already, for ${before}, and a withdrawal keeps its reason" >&2
            worst=1
        elif [ -n "$listed" ]; then
            echo "withdraw-task: ${id} ${version}: the task ${task} is in ${file} already, for ${reason}"
        else
            added+=("${id} ${version} ${task} ${reason}")
        fi
    done
    if [ "$worst" -ne 0 ]; then
        echo "withdraw-task: nothing is written" >&2
        exit "$worst"
    fi
    if [ "${#added[@]}" -eq 0 ]; then
        exit 0
    fi
    header="# The tasks withdrawn from published versions, for the index of the next release and every later
    # one: module, version, task and reason, as \`just withdraw-task\` writes them. It only grows."
    if [ -f "$file" ]; then header=$(awk '!/^#/ { exit } { print }' "$file"); fi
    text=$(printf '%s\n' "$rows" "${added[@]}" | { grep . || true; } | LC_ALL=C sort -t ' ' -k1,1 -k2,2V -k3,3 | awk '
        $1 != module { print $1 ":"; module = $1; version = "" }
        $2 != version { print "  \"" $2 "\":"; version = $2 }
        { print "    " $3 ": " $4 }
    ')
    printf '%s\n' ${header:+"$header"} "$text" > "$file"
    for row in "${added[@]}"; do
        read -r _ version _ <<< "$row"
        echo "withdraw-task: ${id} ${version}: the task ${task} is withdrawn for ${reason}, in ${file}"
    done
    if [ "$reason" = wrong_key ]; then
        echo "withdraw-task: work on the task in these versions stops counting as evidence; where the key was right in one of them, take its lines out before the merge"
    fi
    echo "withdraw-task: this alone goes out as a release, after just modules-check. The next version of ${id} holds the task no more, and a mended one comes under a new ID"

# What the gate of sim reads, for the job "Gate" of ci.yml: the published versions as
# _published writes them, in published/, and what _gate-args writes. With no module the network is
# not asked and args is empty. A failure to read the published versions gives 2 and no args.
# Write what the gate of sim reads, the published versions and every module's package, into a new folder.
gate-inputs dir:
    #!/usr/bin/env bash
    set -euo pipefail
    shopt -s nullglob dotglob
    dir={{quote(dir)}}
    if [ -e "$dir" ] || [ -L "$dir" ]; then
        echo "gate-inputs: ${dir} is there already; the inputs of the gate go into a new folder" >&2
        exit 2
    fi
    mkdir -p "$dir"
    found=false
    for path in modules/*/; do
        name=$(basename "$path")
        if [ ! -L "${path%/}" ] && [[ "$name" != .* ]]; then
            found=true
        fi
    done
    if [ "$found" = false ]; then
        : > "${dir}/args"
        echo "gate-inputs: no modules yet, so the gate has nothing to read"
        exit 0
    fi
    if ! {{quote(just_executable())}} _published "${dir}/published"; then
        echo "gate-inputs: the published versions of the modules cannot be read, so the gate has no input" >&2
        exit 2
    fi
    {{quote(just_executable())}} _gate-args "$dir"

# The package of every module of modules/, in <dir>/packages/<folder>/, and the file <dir>/args,
# one argument a line, of `just gate modules` of sim at SIM_TAG of ci.yml, in the form of sim's
# docs/README.md:
#
#   just gate modules (-index <module-index.json> | -first) [-published <folder>]... [-all] <package folder>...
#
# against <dir>/published/ as _published writes it: -index and a -published for each package it
# unpacked, or -first. Every package goes in, not only the changed ones, since a cell on two modules
# runs on both; whether one changed is sim's to say. -all is the job's to put first, when the pull
# request moves the pin of sim. The paths are dir and what lies under it, as given, so that they
# hold from the folder the job calls sim's gate in. A folder, a link or a name with a dot in modules/ is
# modules-check's to refuse, and is left out here. args is written last, whole or not at all: a
# package module-kit cannot build gives 2.
[private]
_gate-args dir:
    #!/usr/bin/env bash
    set -euo pipefail
    shopt -s nullglob dotglob
    dir={{quote(dir)}}
    published="${dir}/published"
    if [ -f "${published}/first" ] && [ ! -e "${published}/module-index.json" ]; then
        args=(-first)
    elif [ -f "${published}/module-index.json" ] && [ ! -e "${published}/first" ]; then
        args=(-index "${published}/module-index.json")
        for package in "${published}"/packages/*/; do
            args+=(-published "${package%/}")
        done
    else
        echo "_gate-args: ${published} holds neither module-index.json alone nor first alone: what the gate compares with is unsaid" >&2
        exit 2
    fi
    mkdir "${dir}/packages"
    for path in modules/*/; do
        name=$(basename "$path")
        if [ -L "${path%/}" ] || [[ "$name" == .* ]]; then
            continue
        fi
        if ! module-kit build "modules/${name}" "${dir}/packages/${name}" > /dev/null; then
            echo "_gate-args: module-kit could not build modules/${name}, so the gate has no input" >&2
            exit 2
        fi
        args+=("${dir}/packages/${name}")
    done
    printf '%s\n' "${args[@]}" > "${dir}/args.part"
    mv "${dir}/args.part" "${dir}/args"
    echo "_gate-args: ${#args[@]} arguments of the gate in ${dir}/args"

# A module's eval set is its folder eval/, which its package does not carry and the repository
# publishes for good. Its layout is flat: each sample is eval/<id>.json, named by
# the field id of its one JSON object, 1 to 64 lowercase Latin letters, digits and hyphens, and eval/
# holds nothing else — no folder, no link, no other file and nothing named with a dot at any depth,
# which the eval set would leave out and the repository would still publish unchecked. jq
# holds the ID to the name itself, so that no byte of it is lost on the way. The rules of the sample
# file, and those of an eval set that need neither the package nor a key, are spec's: sample-check
# --eval-set novatrail/<folder> on every regular file under eval/ whose name ends in .json, but
# under a name with a dot, as the layout of an eval set of spec's contracts has it. A module with no
# such file is not checked, since a check of no file passes none. sample-check takes
# all of a module's files in one call: it holds whole only the file it reads, and itself refuses two
# samples that share an ID. Only the folders of modules/ are read: a file, a link or a name
# with a dot there is modules-check's to refuse. Every module is checked, and a breach in one
# does not stop the rest; the status is the highest of what failed: 1 for a breach of the layout, a
# sample sample-check refuses and a modules that is no folder, and 2 when jq, spec's tools or
# sample-check could not do their work. A folder whose name gives no module ID stops sample-check
# with 2, and modules-check refuses it in the same job. No key is needed, and nothing is written but
# spec/tools, which spec's _tools installs from its lock file by npm's registry, the only network
# use: a pull request from a fork runs it too.
# Check the layout of each module's eval/, and each module's eval set with spec's sample-check.
eval-check:
    #!/usr/bin/env bash
    set -euo pipefail
    export LC_ALL=C
    shopt -s nullglob dotglob
    if [ ! -e modules ] && [ ! -L modules ]; then
        echo "modules/: no modules yet"
        exit 0
    fi
    if [ -L modules ] || [ ! -d modules ]; then
        echo "modules: not a folder; it holds the folders of the modules" >&2
        exit 1
    fi
    entries=(modules/*)
    if [ "${#entries[@]}" -eq 0 ]; then
        echo "modules/: no modules yet"
        exit 0
    fi
    worst=0
    fail() {
        if [ "$1" -gt "$worst" ]; then worst=$1; fi
    }
    breach() {
        echo "$1" >&2
        fail 1
    }
    jq_runs=""
    tools=""
    held=""
    for path in "${entries[@]}"; do
        module=${path#modules/}
        if [[ "$module" == .* ]] || [ -L "$path" ] || [ ! -d "$path" ]; then
            continue
        fi
        eval="${path}/eval"
        if [ ! -e "$eval" ] && [ ! -L "$eval" ]; then
            continue
        fi
        if [ -L "$eval" ] || [ ! -d "$eval" ]; then
            breach "${eval}: not a folder; eval/ is the folder of the module's eval set"
            continue
        fi
        while IFS= read -r -d '' file; do
            breach "${file}: named with a dot; eval/ holds the files eval/<id>.json alone, and nothing named with a dot"
        done < <(find "$eval" -mindepth 1 -name '.*' -print0 | sort -z)
        for file in "$eval"/*; do
            name=${file##*/}
            if [[ "$name" == .* ]]; then
                continue
            fi
            if [ -L "$file" ] || [ ! -f "$file" ]; then
                breach "${file}: a folder, a link or a special file; eval/ holds the files eval/<id>.json alone"
                continue
            fi
            if ! [[ "$name" =~ ^[a-z0-9-]{1,64}\.json$ ]]; then
                breach "${file}: not eval/<id>.json, whose <id> is 1 to 64 lowercase Latin letters, digits and hyphens"
                continue
            fi
            if [ -z "$jq_runs" ]; then
                if jq --version > /dev/null 2>&1; then
                    jq_runs=yes
                else
                    echo "eval-check: jq cannot be run; the toolchain stage has it" >&2
                    jq_runs=no
                fi
            fi
            if [ "$jq_runs" = no ]; then
                fail 2
                continue
            fi
            # The ID comes out as JSON, quotes and escapes and all, and is compared in jq, so that a
            # newline or a NUL at its end, which the shell would drop, still makes it another ID.
            if ! id=$(jq -e -r -s 'if length == 1 and (.[0] | type) == "object" and (.[0].id | type) == "string" then .[0].id | @json else empty end' "$file" 2> /dev/null); then
                breach "${file}: holds no one JSON object with a string id, so its name cannot be held to its sample's ID"
            elif ! jq -e -s --arg name "${name%.json}" '.[0].id == $name' "$file" > /dev/null 2>&1; then
                breach "${file}: its sample's ID is ${id}, and a sample lies in eval/<its ID>.json"
            fi
        done
        files=()
        while IFS= read -r -d '' file; do
            files+=("$file")
        done < <(find "$eval" -mindepth 1 -name '.*' -prune -o -name '*.json' -type f -print0 | sort -z)
        if [ "${#files[@]}" -eq 0 ]; then
            continue
        fi
        held=yes
        # spec's tools are installed first, by sample-check's own dependency _tools, so that npm,
        # which fails with 1 as a refusal does, cannot pass for one: after it, sample-check gives 1
        # when a file breaks a rule and 2 when it cannot check, and any status above 2 is that too.
        if [ -z "$tools" ]; then
            if {{quote(just_executable())}} -f spec/justfile _tools; then
                tools=yes
            else
                echo "eval-check: the tools of spec's sample-check cannot be installed, so no eval set is checked" >&2
                tools=no
            fi
        fi
        if [ "$tools" = no ]; then
            fail 2
            continue
        fi
        status=0
        {{quote(just_executable())}} -f spec/justfile sample-check --eval-set "novatrail/${module}" "${files[@]}" || status=$?
        if [ "$status" -gt 2 ]; then status=2; fi
        fail "$status"
    done
    if [ "$worst" -eq 0 ] && [ -z "$held" ]; then
        echo "eval-check: every eval/ is laid out as eval/<id>.json, and no module holds a sample"
    elif [ "$worst" -eq 0 ]; then
        echo "eval-check: every eval/ is laid out as eval/<id>.json, and sample-check holds the eval set of every module that has one"
    fi
    exit "$worst"

# Where the toolchain stage installs canvas's generator, synthetic-module_<CANVAS_VERSION>.mjs; the
# tests of the recipes put a stand-in elsewhere by CANVAS_LIB.
canvas_lib := env("CANVAS_LIB", "/usr/local/lib/canvas")

# A synthetic sample is one of a task of the module, made on the package of the commit it lies in,
# and names the tag of the newest release of modules. A person runs it in the
# devcontainer; it writes into the module's eval/ and nothing else.
# Write synthetic samples of a module's eval set, <task>:<seed> each, with canvas's generator.
[positional-arguments]
synthetic module *calls:
    #!/usr/bin/env bash
    set -euo pipefail
    if [ "$#" -lt 2 ]; then
        echo "synthetic: name the module and the samples to write, <task>:<seed> each" >&2
        exit 2
    fi
    module=$1
    shift
    {{quote(just_executable())}} _synthetic "$module" "" "$@"

# The synthetic samples <task>:<seed> of modules/<module>/, written into its eval/ by canvas's
# generator on the package module-kit build makes of the module, for the release tag, or when it is
# empty the newest release's, asked for only after every check that needs no network.
# The generator and module-kit must be the ones the Dockerfile pins, so that a container not
# rebuilt after a raise writes no sample CI would not make. The calls go to the generator as they
# are, in its form:
#
#   node synthetic-module_<tag>.mjs --module <package> <tag> <folder> <task>:<seed>...
#
# It checks every call before it writes any file, writes nothing when one fails, and never writes
# over a person's sample; its lines, its reasons and its status are the recipe's: 0 when it wrote
# them all, 1 when it refused a call — a template, a task it does not draw, a seed named twice —
# and 2 when a call was out of form. The recipe's own status is 1 when the package's ID is not
# novatrail/<module>, module-kit's when it refuses the module, and 2 when it cannot do its
# work.
[private]
[positional-arguments]
_synthetic module tag *calls:
    #!/usr/bin/env bash
    set -euo pipefail
    module=$1 tag=$2
    shift 2
    if [ "$#" -eq 0 ]; then
        echo "_synthetic: name the samples to write, <task>:<seed> each" >&2
        exit 2
    fi
    path="modules/${module}"
    if [ -z "$module" ] || [[ "$module" == */* || "$module" == .* ]] || [ -L "$path" ] || [ ! -d "$path" ]; then
        echo "_synthetic: ${path} is no folder of a module in modules/" >&2
        exit 2
    fi
    # The generator writes into eval/ and makes it when it is not there; a link or a file there would
    # take the samples elsewhere, which eval-check would refuse only once they were written.
    if [ -L "${path}/eval" ] || { [ -e "${path}/eval" ] && [ ! -d "${path}/eval" ]; }; then
        echo "_synthetic: ${path}/eval is a link or no folder; eval/ is the folder of the module's eval set" >&2
        exit 2
    fi
    if [ -n "$tag" ] && ! [[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
        echo "_synthetic: ${tag} is no tag vX.Y.Z of a release of modules" >&2
        exit 2
    fi
    {{quote(just_executable())}} _pinned-module-kit
    generator=$({{quote(just_executable())}} _generator)
    package=$(mktemp -d)
    trap 'rm -rf "$package"' EXIT
    if [ -z "$tag" ]; then
        tag=$({{quote(just_executable())}} _newest-release "${package}/module-index.json")
        if [ -z "$tag" ]; then
            echo "_synthetic: modules has no release yet, and a synthetic sample names the release its package is of" >&2
            exit 2
        fi
    fi
    status=0
    module-kit build "$path" "${package}/package" || status=$?
    if [ "$status" -ne 0 ]; then
        exit "$status"
    fi
    if ! id=$(jq -er '.id | strings' "${package}/package/inventory.json"); then
        echo "_synthetic: the package module-kit built names no ID in its inventory.json" >&2
        exit 2
    fi
    if [ "$id" != "novatrail/${module}" ]; then
        echo "_synthetic: the module's ID is ${id}, and the module in modules/${module}/ is novatrail/${module}" >&2
        exit 1
    fi
    node "$generator" --module "${package}/package" "$tag" "${path}/eval" "$@"

# Fails with 2 unless the module-kit on the PATH is the one MODULE_KIT_VERSION of the Dockerfile
# pins: a container not rebuilt after a raise would write or check a sample with another CLI than
# CI's.
[private]
_pinned-module-kit:
    #!/usr/bin/env bash
    set -euo pipefail
    pinned=$({{quote(just_executable())}} _dockerfile-arg .devcontainer/Dockerfile MODULE_KIT_VERSION)
    if ! version=$(module-kit --version | sed -n 1p); then
        echo "_pinned-module-kit: module-kit cannot be run; the stage toolchain-core installs it" >&2
        exit 2
    fi
    if [ "$version" != "module-kit ${pinned}" ]; then
        echo "_pinned-module-kit: the module-kit on the PATH says \"${version}\", and .devcontainer/Dockerfile pins module-kit ${pinned}: rebuild the container" >&2
        exit 2
    fi

# The path of canvas's generator, printed once it is the file the Dockerfile pins: the stage's
# synthetic-module_<CANVAS_VERSION>.mjs, a regular file whose sum is CANVAS_SYNTHETIC_SHA256.
# The status is 2 otherwise: a container not rebuilt after a raise would draw samples CI does not.
[private]
_generator:
    #!/usr/bin/env bash
    set -euo pipefail
    canvas=$({{quote(just_executable())}} _dockerfile-arg .devcontainer/Dockerfile CANVAS_VERSION)
    wanted=$({{quote(just_executable())}} _dockerfile-arg .devcontainer/Dockerfile CANVAS_SYNTHETIC_SHA256)
    generator={{quote(canvas_lib)}}"/synthetic-module_${canvas}.mjs"
    if [ -L "$generator" ] || [ ! -f "$generator" ]; then
        echo "_generator: ${generator} is not there; the toolchain stage installs canvas's generator ${canvas}: rebuild the container" >&2
        exit 2
    fi
    sum=$(sha256sum < "$generator" | cut -d ' ' -f 1)
    if [ "$sum" != "$wanted" ]; then
        echo "_generator: ${generator} is ${sum}, and .devcontainer/Dockerfile pins ${wanted}: rebuild the container" >&2
        exit 2
    fi
    echo "$generator"

# Every sample of a module's eval set is one of the package of the commit it lies in: a pull request
# that changes the open view of a task re-makes its synthetic samples and removes the samples of
# people in the same pull request. Of each file eval-check gives sample-check, jq reads
# the origin, the task's source and ID, the seed and the digest of the open view, and nothing else:
# a person's sample is never printed. A module with no sample is not built; the others are, by the
# pinned module-kit, and their samples go to _match-synthetic and _match-people. A file outside the
# layout eval/<id>.json, whose fields cannot be read or that names another module, is refused here
# too, so that no sample passes unchecked. Every module is checked, a refusal in one does not stop
# the rest, and the status is the highest of what failed: 1 for a sample that is not one of the
# package, 2 for what could not do its work. No network and no key: a pull request from a fork runs
# it too. The rows between the recipes are a line a sample, its fields split by U+001F, which no
# field holds: a tab would let read merge an empty seed with the next field.
# Hold each sample of every module's eval set to the package of this commit.
eval-match:
    #!/usr/bin/env bash
    set -euo pipefail
    export LC_ALL=C
    shopt -s nullglob dotglob
    if [ -L modules ] || [ ! -d modules ]; then
        echo "eval-match: no modules/, so no sample"
        exit 0
    fi
    work=$(mktemp -d)
    trap 'rm -rf "$work"' EXIT
    us=$'\x1f'
    worst=0
    fail() {
        if [ "$1" -gt "$worst" ]; then worst=$1; fi
    }
    breach() {
        echo "$1" >&2
        fail 1
    }
    pinned=""
    jq_runs=""
    held=""
    for path in modules/*; do
        module=${path#modules/}
        if [[ "$module" == .* ]] || [ -L "$path" ] || [ ! -d "$path" ] || [ -L "${path}/eval" ] || [ ! -d "${path}/eval" ]; then
            continue
        fi
        files=()
        while IFS= read -r -d '' file; do
            files+=("$file")
        done < <(find "${path}/eval" -mindepth 1 -name '.*' -prune -o -name '*.json' -type f -print0 | sort -z)
        if [ "${#files[@]}" -eq 0 ]; then
            continue
        fi
        held=yes
        if [ -z "$jq_runs" ]; then
            if jq --version > /dev/null 2>&1; then jq_runs=yes; else jq_runs=no; fi
        fi
        if [ "$jq_runs" = no ]; then
            echo "eval-match: jq cannot be run; the toolchain stage has it" >&2
            fail 2
            continue
        fi
        rows="${work}/${module}"
        mkdir "$rows"
        : > "${rows}/synthetic"
        : > "${rows}/people"
        for file in "${files[@]}"; do
            if ! [[ "$file" =~ ^modules/[^/]+/eval/[a-z0-9-]{1,64}\.json$ ]]; then
                breach "${file}: outside the layout eval/<id>.json, which eval-check refuses, so it is not held to the package"
                continue
            fi
            if ! row=$(jq -e -r -s '
                if length == 1 and (.[0] | type) == "object" and (.[0].task | type) == "object" and (.[0].task.modules | type) == "object" then
                    .[0] as $s | [
                        (if ($s.synthetic | type) == "object" then "synthetic" elif ($s.person | type) == "object" then "person" else "none" end),
                        $s.task.modules.module, $s.task.task,
                        (if ($s.synthetic | type) == "object" then $s.synthetic.seed else $s.task.seed end),
                        $s.task.modules.tag, $s.task.open_view_digest
                    ] | map(if type == "string" and (test("[\u0000-\u001f]") | not) then . else "" end) | join("\u001f")
                else empty end' "$file" 2> /dev/null); then
                breach "${file}: holds no sample whose task and origin can be read, so it cannot be held to the package"
                continue
            fi
            IFS=$us read -r origin of task seed tag digest <<< "$row"
            if [ "$of" != "novatrail/${module}" ]; then
                breach "${file}: a sample of the eval set of novatrail/${module} is of a task of that module"
                continue
            fi
            if ! [[ "$task" =~ ^[a-z0-9][a-z0-9-]*$ && "$seed" =~ ^(0|[1-9][0-9]*)?$ ]]; then
                breach "${file}: names no task ID and seed that can be held to the package"
                continue
            fi
            case "$origin" in
                synthetic)
                    if [ -z "$seed" ] || ! [[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
                        breach "${file}: a synthetic sample with no seed, or no tag vX.Y.Z of modules, cannot be drawn again"
                        continue
                    fi
                    printf '%s\n' "${file}${us}${task}${us}${seed}${us}${tag}" >> "${rows}/synthetic"
                    ;;
                person)
                    # A Claude Code session may read eval/synthetic-*.json alone (.claude/settings.json),
                    # so a person's sample never takes that name.
                    if [[ "${file##*/}" == synthetic-* ]]; then
                        breach "${file}: the ID of a person's sample begins with synthetic-, which only a synthetic sample's does, and such a file a Claude Code session may read"
                        continue
                    fi
                    printf '%s\n' "${file}${us}${task}${us}${seed}${us}${digest}" >> "${rows}/people"
                    ;;
                *)
                    breach "${file}: neither a person's sample nor a synthetic one, so it cannot be held to the package"
                    ;;
            esac
        done
        if [ ! -s "${rows}/synthetic" ] && [ ! -s "${rows}/people" ]; then
            continue
        fi
        if [ -z "$pinned" ]; then
            if {{quote(just_executable())}} _pinned-module-kit; then pinned=yes; else pinned=no; fi
        fi
        if [ "$pinned" = no ]; then
            fail 2
            continue
        fi
        status=0
        module-kit build "$path" "${rows}/package" > /dev/null || status=$?
        if [ "$status" -ne 0 ]; then
            echo "eval-match: module-kit cannot build ${path}, so its samples are not held to its package" >&2
            fail 2
            continue
        fi
        if [ -s "${rows}/synthetic" ]; then
            status=0
            {{quote(just_executable())}} _match-synthetic "$module" "${rows}/package" "${rows}/synthetic" || status=$?
            if [ "$status" -gt 2 ]; then status=2; fi
            fail "$status"
        fi
        if [ -s "${rows}/people" ]; then
            status=0
            {{quote(just_executable())}} _match-people "novatrail/${module}" "${rows}/package" "${rows}/people" || status=$?
            if [ "$status" -gt 2 ]; then status=2; fi
            fail "$status"
        fi
    done
    if [ "$worst" -eq 0 ] && [ -z "$held" ]; then
        echo "eval-match: no module holds a sample"
    elif [ "$worst" -eq 0 ]; then
        echo "eval-match: every sample of every eval set is one of the package of this commit"
    fi
    exit "$worst"

# The synthetic samples of modules/<module>/ in rows — the file, task, seed and tag each names —,
# drawn again by canvas's generator on the package with the tag of each file, not the newest: the
# tag says only what a sample was made on. Each is compared with its file in all but
# task.modules.version and task.modules.package_digest, which spec's contracts keep out of the
# comparison, so that a change of another task of the module re-makes none of them; a change of the
# task's open view, its picture or the generator does. The generator is called on 50 samples of one
# tag at a time, into a new folder: it holds every sample of a call in memory and writes none when
# one fails, so a batch it refuses is drawn again a sample at a time, each compared or refused with
# the generator's own reason on stderr. The status is 1 when a sample is not drawn again the same or
# the generator refuses it, and 2 when the recipe cannot do its work.
[private]
_match-synthetic module package rows:
    #!/usr/bin/env bash
    set -euo pipefail
    module={{quote(module)}}
    package={{quote(package)}}
    rows={{quote(rows)}}
    us=$'\x1f'
    generator=$({{quote(just_executable())}} _generator)
    work=$(mktemp -d)
    trap 'rm -rf "$work"' EXIT
    batch=50
    worst=0
    fail() {
        if [ "$1" -gt "$worst" ]; then worst=$1; fi
    }
    same=0
    n=0
    # Compare the file of calls[i] with the drawing of it in the folder given.
    compare() {
        local i=$1 out=$2 file=${files[$1]} left right
        local again="${out}/${file##*/}" remake="re-make it: just synthetic ${module} ${calls[$1]}"
        if [ ! -f "$again" ]; then
            echo "${file}: canvas's generator draws ${calls[$i]} as another file, so this one is no sample it draws; ${remake}" >&2
            fail 1
        elif ! left=$(jq -cS 'del(.task.modules.version, .task.modules.package_digest)' "$file") \
            || ! right=$(jq -cS 'del(.task.modules.version, .task.modules.package_digest)' "$again"); then
            echo "_match-synthetic: jq cannot read ${file} or its drawing, so they are not compared" >&2
            fail 2
        elif [ "$left" != "$right" ]; then
            echo "${file}: is not what canvas's generator draws of ${calls[$i]} on this commit's package, with the tag ${tag}; ${remake}" >&2
            fail 1
        else
            same=$((same + 1))
        fi
    }
    while IFS= read -r tag; do
        files=()
        calls=()
        while IFS=$us read -r file task seed _; do
            files+=("$file")
            calls+=("${task}:${seed}")
        done < <(awk -F "$us" -v tag="$tag" '$4 == tag' "$rows")
        for ((start = 0; start < ${#calls[@]}; start += batch)); do
            n=$((n + 1))
            out="${work}/${n}"
            status=0
            node "$generator" --module "$package" "$tag" "$out" "${calls[@]:start:batch}" > /dev/null 2>&1 || status=$?
            if [ "$status" -eq 0 ]; then
                for ((i = start; i < start + batch && i < ${#calls[@]}; i++)); do compare "$i" "$out"; done
                rm -rf "$out"
                continue
            fi
            for ((i = start; i < start + batch && i < ${#calls[@]}; i++)); do
                out="${work}/${n}-${i}"
                status=0
                node "$generator" --module "$package" "$tag" "$out" "${calls[$i]}" > /dev/null || status=$?
                if [ "$status" -eq 0 ]; then
                    compare "$i" "$out"
                else
                    if [ "$status" -gt 2 ]; then status=2; fi
                    echo "${files[$i]}: canvas's generator draws ${calls[$i]} no more on this commit's package of novatrail/${module}, with the tag ${tag}, for the reason above; re-make or remove it" >&2
                    fail "$status"
                fi
                rm -rf "$out"
            done
        done
    done < <(cut -d "$us" -f 4 "$rows" | sort -u)
    echo "_match-synthetic: ${same} synthetic samples of novatrail/${module} are drawn again the same on this commit's package"
    exit "$worst"

# The samples of people of a module in rows — the file, the task, the seed of its instance when the
# task is a template, and the digest of the open view each names —, held to the open views of the
# package. module-kit open, over the package and an index of it alone, gives the digest of each
# task's open view and of each instance of a template by its seed, as the runner will read the task;
# open asks for a seed, so 0 stands in when no sample has one. The index names nothing withdrawn: a
# sample is held to what the package holds, and a withdrawn task stays in the version that has it. A
# sample whose task or seed is not in the package, or whose open view has another digest, was made on
# another open view and is refused with 1. Nothing of a sample but its file, task and seed is
# printed. The status is 2 when module-kit cannot open the package.
[private]
_match-people module package rows:
    #!/usr/bin/env bash
    set -euo pipefail
    module={{quote(module)}}
    package={{quote(package)}}
    rows={{quote(rows)}}
    us=$'\x1f'
    work=$(mktemp -d)
    trap 'rm -rf "$work"' EXIT
    seeds=()
    while IFS= read -r seed; do
        seeds+=(--seed "$seed")
    done < <(cut -d "$us" -f 3 "$rows" | { grep . || true; } | sort -u)
    if [ "${#seeds[@]}" -eq 0 ]; then seeds=(--seed 0); fi
    if [ -f widgets/withdrawn-bundles.json ]; then
        bundles=(--withdrawn-bundles widgets/withdrawn-bundles.json)
    else
        bundles=(--no-withdrawn-bundles)
    fi
    if ! module-kit index --first --tag v0.0.0 --no-withdrawals --no-withdrawn-tasks "${bundles[@]}" --no-courses --out "${work}/module-index.json" "$package" > /dev/null \
        || ! module-kit open --index "${work}/module-index.json" --latest "${work}/module-index.json" "${seeds[@]}" \
            --out "${work}/open" "$package" > /dev/null; then
        echo "_match-people: module-kit cannot open the package of ${module}, so its samples of people are not held to it" >&2
        exit 2
    fi
    # The views by task and seed, as strings: a seed is up to 2^64, past what awk holds as a number.
    declare -A views=()
    if ! listed=$(jq -r --arg id "$module" '.modules[] | select(.id == $id) | .tasks[] | [.task.id, (.seed // ""), .open_view_digest] | join("\u001f")' \
        "${work}/open/open-views.json"); then
        echo "_match-people: the open views module-kit wrote of ${module} cannot be read" >&2
        exit 2
    fi
    while IFS=$us read -r id seed digest; do
        if [ -n "$id" ]; then views["${id}${us}${seed}"]=$digest; fi
    done <<< "$listed"
    worst=0
    held=0
    while IFS=$us read -r file task seed digest; do
        instance=$task
        if [ -n "$seed" ]; then instance="${task} with the seed ${seed}"; fi
        open=${views["${task}${us}${seed}"]:-}
        if [ -z "$open" ]; then
            echo "${file}: the package of this commit has no open view of ${instance}; remove the sample" >&2
            worst=1
        elif [ "$open" != "$digest" ]; then
            echo "${file}: the open view of ${instance} is not the one the sample was made on; remove the sample" >&2
            worst=1
        else
            held=$((held + 1))
        fi
    done < "$rows"
    echo "_match-people: ${held} samples of people of ${module} are of open views of this commit's package"
    exit "$worst"

# What .github's shared release.yml runs to build a release's files, in the stage toolchain-core of
# the commit it releases, on that commit's tree from git archive: no git, no submodule —
# spec/ is an empty folder —, no token and no network. version is the release's tag,
# vX.Y.Z; previous the read-only path of module-index.json of the newest release, which
# release-verify accepted before the build, relative to where the recipe is called, or "" for the
# first release, told to module-kit index by --first; no withdrawals.yaml is told by
# --no-withdrawals, no withdrawn-tasks.yaml by --no-withdrawn-tasks, no
# widgets/withdrawn-bundles.json by --no-withdrawn-bundles, and no courses/ by --no-courses, so
# nothing is left unsaid. Every module and every course file is checked by _modules-check, and every
# module built, since with no git the recipe cannot tell which changed. index keeps each entry of the previous index as it was and
# refuses another digest for a version it names (module-index.one-package), and another course for
# a version of a course it names (module-index.one-course), so an archive goes out only for a package whose entry names this
# release: sha256-<hex>.tar.gz, by its package_digest, the sha256 of its inventory.json, with the
# package's files at the archive's root, no top folder, no ./ and nothing else. The archive is the
# same bytes on every runner: names sorted, no owner, one mode and time for every entry, and no name
# or time in the gzip header. dist/ is made afresh and holds module-index.json, LICENSE and the
# archives, which the release then signs; a failed run leaves no dist/.
# Build a release's files into dist/, for a version such as v0.1.0 and the previous index or "".
release-files version previous:
    #!/usr/bin/env bash
    set -euo pipefail
    rm -rf dist
    version={{quote(version)}}
    previous={{quote(previous)}}
    if ! [[ "$version" =~ ^v(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$ ]]; then
        echo "release-files: the version is a tag vX.Y.Z, as v0.1.0, not ${version}" >&2
        exit 2
    fi
    if [ -n "$previous" ] && [[ "$previous" != /* ]]; then
        previous={{quote(invocation_directory())}}/$previous
    fi
    if [ -z "$previous" ]; then
        against=(--first)
    elif [ -f "$previous" ] && [ -r "$previous" ]; then
        against=(--previous "$previous")
    else
        echo "release-files: ${previous} is no file that can be read, and the first release says so by an empty string" >&2
        exit 2
    fi
    if ! listed=$({{quote(just_executable())}} _withdrawal-args); then
        exit 2
    fi
    mapfile -t withdrawn <<< "$listed"
    if [ -e courses ] || [ -L courses ]; then
        courses=(--courses courses)
    else
        courses=(--no-courses)
    fi
    if [ -f widgets/withdrawn-bundles.json ]; then
        bundles=(--withdrawn-bundles widgets/withdrawn-bundles.json)
    else
        bundles=(--no-withdrawn-bundles)
    fi
    shopt -s nullglob dotglob
    entries=(modules/*)
    if [ -L modules ] || [ ! -d modules ] || [ "${#entries[@]}" -eq 0 ]; then
        echo "release-files: modules/ holds no module, and a release has nothing to index" >&2
        exit 2
    fi
    work=$(mktemp -d)
    trap 'rm -rf "$work"' EXIT
    # The tree, the pinned CLI, check and the ID of each module and course, by the one copy of
    # those rules: _modules-check, against no published version. The comparison with them is CI's,
    # on this same commit; what a release needs of it, index holds: one-package, version-above,
    # one-course and course-version-above.
    mkdir "${work}/published"
    echo "release-files checks the modules; the published versions are CI's to compare with" > "${work}/published/first"
    {{quote(just_executable())}} _modules-check "${work}/published"
    mkdir "${work}/packages" "${work}/dist"
    packages=()
    for path in "${entries[@]}"; do
        package="${work}/packages/${path#modules/}"
        module-kit build "$path" "$package"
        packages+=("$package")
    done
    index="${work}/dist/module-index.json"
    module-kit index "${against[@]}" --tag "$version" "${withdrawn[@]}" "${bundles[@]}" "${courses[@]}" --out "$index" "${packages[@]}"
    jq -r --arg tag "$version" '.courses // {} | to_entries[] | .key as $id | .value | to_entries[]
        | select(.value.release == $tag) | "release-files: the course \($id) \(.key), in the index"' "$index"
    for package in "${packages[@]}"; do
        id=$(jq -er '.id | strings' "${package}/inventory.json")
        module=$(jq -er '.version | strings' "${package}/inventory.json")
        if ! entry=$(jq -ec --arg id "$id" --arg v "$module" '.modules[$id][$v] | objects' "$index"); then
            echo "release-files: the index module-kit built names no entry of ${id} ${module}" >&2
            exit 2
        fi
        named=$(jq -er '.release | strings' <<< "$entry")
        digest=$(jq -er '.package_digest | strings' <<< "$entry")
        if [ "$named" != "$version" ]; then
            echo "release-files: ${id} ${module} stays in ${named}, which published it"
            continue
        fi
        own="sha256:$(sha256sum < "${package}/inventory.json" | cut -d ' ' -f 1)"
        if [ "$own" != "$digest" ]; then
            echo "release-files: ${id} ${module}: the index names the package ${digest}, and its inventory.json is ${own}" >&2
            exit 2
        fi
        found=()
        for member in "$package"/*; do
            found+=("${member##*/}")
        done
        if [ "${found[*]}" != "device device.json inventory.json server.json" ] || [ -L "${package}/device" ] || [ ! -d "${package}/device" ]; then
            echo "release-files: ${id} ${module}: the package holds ${found[*]}, not inventory.json, server.json, device.json and the folder device/ alone" >&2
            exit 2
        fi
        archive="${work}/dist/${digest/:/-}.tar.gz"
        tar --create --format=gnu --sort=name --owner=0 --group=0 --numeric-owner \
            --mode=u=rwX,go=rX --mtime=@0 --directory="$package" --file=- \
            -- inventory.json server.json device.json device \
            | gzip -n -9 > "$archive"
        echo "release-files: ${id} ${module}, ${digest}, in ${archive##*/}"
    done
    cp LICENSE "${work}/dist/LICENSE"
    mv "${work}/dist" dist
    echo "release-files: the files of ${version} are in dist/"

# The release's SHA256SUMS and its bundle come from its public address with no token, spec's
# release-verify checks the signature, and the sums of both linux binaries are held to
# the Dockerfile's, so the chain of digests runs from a verified file to the binary the stage
# toolchain-core installs.
# Verify the signature of the module-kit release that the Dockerfile pins, and its sums.
module-kit-verify:
    #!/usr/bin/env bash
    set -euo pipefail
    tag=$({{quote(just_executable())}} _dockerfile-arg .devcontainer/Dockerfile MODULE_KIT_VERSION)
    if ! [[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
        echo "module-kit-verify: MODULE_KIT_VERSION is ${tag}, not a tag vX.Y.Z" >&2
        exit 1
    fi
    release=$(mktemp -d)
    trap 'rm -rf "$release"' EXIT
    for file in SHA256SUMS SHA256SUMS.sigstore.json; do
        {{quote(just_executable())}} _fetch "https://github.com/altnovatrail/module-kit/releases/download/${tag}/${file}" "${release}/${file}"
    done
    {{quote(just_executable())}} -f spec/justfile release-verify module-kit "$tag" "${release}/SHA256SUMS"
    {{quote(just_executable())}} _module-kit-sums "${release}/SHA256SUMS" .devcontainer/Dockerfile

# The sums of module-kit_<tag>_linux_amd64 and module-kit_<tag>_linux_arm64 in a release's
# SHA256SUMS, each listed once, against MODULE_KIT_SHA256_AMD64 and MODULE_KIT_SHA256_ARM64, for the
# tag MODULE_KIT_VERSION, of a Dockerfile. Apart from the network, so that its tests need none.
[private]
_module-kit-sums sums dockerfile:
    #!/usr/bin/env bash
    set -euo pipefail
    sums={{quote(sums)}}
    dockerfile={{quote(dockerfile)}}
    tag=$({{quote(just_executable())}} _dockerfile-arg "$dockerfile" MODULE_KIT_VERSION)
    failed=0
    for arch in amd64 arm64; do
        name="module-kit_${tag}_linux_${arch}"
        wanted=$({{quote(just_executable())}} _dockerfile-arg "$dockerfile" "MODULE_KIT_SHA256_${arch^^}")
        if ! [[ "$wanted" =~ ^[0-9a-f]{64}$ ]]; then
            echo "_module-kit-sums: MODULE_KIT_SHA256_${arch^^} is not a sha256 of 64 lowercase hexadecimal digits" >&2
            failed=1
            continue
        fi
        listed=$(awk -v name="$name" '$2 == name { print $1 }' "$sums")
        count=$(grep -c . <<< "$listed" || true)
        if [ "$count" -ne 1 ]; then
            echo "_module-kit-sums: ${sums} lists ${name} not once but ${count} times" >&2
            failed=1
            continue
        fi
        if [ "$listed" != "$wanted" ]; then
            echo "_module-kit-sums: ${name} is ${listed} in SHA256SUMS, and MODULE_KIT_SHA256_${arch^^} is ${wanted}" >&2
            failed=1
            continue
        fi
        echo "module-kit ${tag}: ${name} ${listed}"
    done
    exit "$failed"

# As module-kit-verify does for module-kit's binary: the release's SHA256SUMS and bundle from its
# public address with no token, the signature by spec's release-verify, and the sum of
# synthetic-module_<tag>.mjs held to the Dockerfile's.
# Verify the signature of the canvas release whose generator the Dockerfile pins, and its sum.
canvas-verify:
    #!/usr/bin/env bash
    set -euo pipefail
    tag=$({{quote(just_executable())}} _dockerfile-arg .devcontainer/Dockerfile CANVAS_VERSION)
    if ! [[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
        echo "canvas-verify: CANVAS_VERSION is ${tag}, not a tag vX.Y.Z" >&2
        exit 1
    fi
    release=$(mktemp -d)
    trap 'rm -rf "$release"' EXIT
    for file in SHA256SUMS SHA256SUMS.sigstore.json; do
        {{quote(just_executable())}} _fetch "https://github.com/altnovatrail/canvas/releases/download/${tag}/${file}" "${release}/${file}"
    done
    {{quote(just_executable())}} -f spec/justfile release-verify canvas "$tag" "${release}/SHA256SUMS"
    {{quote(just_executable())}} _canvas-sum "${release}/SHA256SUMS" .devcontainer/Dockerfile

# The sum of synthetic-module_<tag>.mjs in a release's SHA256SUMS, listed once, against
# CANVAS_SYNTHETIC_SHA256, for the tag CANVAS_VERSION, of a Dockerfile. Apart from the network, so
# that its tests need none.
[private]
_canvas-sum sums dockerfile:
    #!/usr/bin/env bash
    set -euo pipefail
    sums={{quote(sums)}}
    dockerfile={{quote(dockerfile)}}
    tag=$({{quote(just_executable())}} _dockerfile-arg "$dockerfile" CANVAS_VERSION)
    wanted=$({{quote(just_executable())}} _dockerfile-arg "$dockerfile" CANVAS_SYNTHETIC_SHA256)
    name="synthetic-module_${tag}.mjs"
    if ! [[ "$wanted" =~ ^[0-9a-f]{64}$ ]]; then
        echo "_canvas-sum: CANVAS_SYNTHETIC_SHA256 is not a sha256 of 64 lowercase hexadecimal digits" >&2
        exit 1
    fi
    listed=$(awk -v name="$name" '$2 == name { print $1 }' "$sums")
    count=$(grep -c . <<< "$listed" || true)
    if [ "$count" -ne 1 ]; then
        echo "_canvas-sum: ${sums} lists ${name} not once but ${count} times" >&2
        exit 1
    fi
    if [ "$listed" != "$wanted" ]; then
        echo "_canvas-sum: ${name} is ${listed} in SHA256SUMS, and CANVAS_SYNTHETIC_SHA256 is ${wanted}" >&2
        exit 1
    fi
    echo "canvas ${tag}: ${name} ${listed}"

# The value of `ARG <name>=<value>` in a Dockerfile, which holds it once.
[private]
_dockerfile-arg dockerfile name:
    #!/usr/bin/env bash
    set -euo pipefail
    dockerfile={{quote(dockerfile)}}
    name={{quote(name)}}
    if [ ! -f "$dockerfile" ] || [ ! -r "$dockerfile" ]; then
        echo "_dockerfile-arg: ${dockerfile} is no file that can be read" >&2
        exit 1
    fi
    count=$(grep -c "^ARG ${name}=" "$dockerfile" || true)
    if [ "$count" -ne 1 ]; then
        echo "_dockerfile-arg: ${dockerfile} sets ARG ${name} not once but ${count} times" >&2
        exit 1
    fi
    sed -n "s/^ARG ${name}=//p" "$dockerfile"

# The gate of widget kinds, tools/widgets/gate.ts, over every module: what module-kit cannot check
# of a lesson over a widget and a task on one, since only the kind knows it — each scene and its key
# proved by the kind solver of the release of widgets that package.json pins, each move, part and
# hint, each step's expected state, each task's key mapped from the proof, and the files of the kind
# in a module's widgets/ held to the release's sums in widgets/. It fetches nothing: widgets-verify
# holds widgets/ to the release's signature. With --write it writes the scene vectors of each task
# answered by its widget's state, which a run without it holds to those it would write. A module
# with no widgets/ uses no kind, and the gate passes it.
# Check the lessons over a widget and the tasks on one by the kind solver of widgets.
widgets-check *args: _tasks-install
    node tools/widgets/gate.ts {{args}} modules/*/

# The gate of translations, tools/tasks/translate.ts, on each language every module's manifest
# names, with the module's source where it has one, and on what a source holds of a language its
# module's manifest does not name yet: module-kit on the module in the language, the gate of widget
# kinds on its lessons and tasks in it, and its words against the base's.
# Check every translation the modules carry or their sources stage.
translations-check: _tasks-install
    node tools/tasks/translate.ts --all modules sources

# As module-kit-verify does for module-kit's binary: the SHA256SUMS of the widgets release whose
# package package.json pins, and its bundle, from its public address with no token, the signature
# by spec's release-verify, and that SHA256SUMS against the copy in widgets/, which the gate reads.
# Verify the signature of the widgets release package.json pins, and the copy of its sums.
widgets-verify:
    #!/usr/bin/env bash
    set -euo pipefail
    if ! version=$(jq -er '.devDependencies["@altnovatrail/widgets"] | strings' package.json) \
        || ! [[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
        echo "widgets-verify: package.json pins no exact version of @altnovatrail/widgets" >&2
        exit 1
    fi
    release=$(mktemp -d)
    trap 'rm -rf "$release"' EXIT
    for file in SHA256SUMS SHA256SUMS.sigstore.json; do
        {{quote(just_executable())}} _fetch "https://github.com/altnovatrail/widgets/releases/download/v${version}/${file}" "${release}/${file}"
    done
    {{quote(just_executable())}} -f spec/justfile release-verify widgets "v${version}" "${release}/SHA256SUMS"
    {{quote(just_executable())}} _widgets-sums "${release}/SHA256SUMS" widgets/SHA256SUMS

# A release's SHA256SUMS against its copy, byte for byte. Apart from the network, so that its tests
# need none.
[private]
_widgets-sums release copy:
    #!/usr/bin/env bash
    set -euo pipefail
    if ! cmp -s {{quote(release)}} {{quote(copy)}}; then
        echo "_widgets-sums: "{{quote(copy)}}" is not the SHA256SUMS of the release; copy it again, with its files" >&2
        exit 1
    fi
    echo "widgets: "{{quote(copy)}}" is the release's SHA256SUMS"

# spec's xrepo ship runs this by .github/pins.json once it has verified the release <tag> of
# widgets and raised package.json to its package: the folder holds the release's SHA256SUMS, its
# signature and the files the pins name, each held to its sum. It refuses, before it writes
# anything, a tag package.json does not pin and a release without a file that modules keeps.
# Lay widgets/ and each module's widgets/<kind>.* anew from the verified files of widgets <tag>.
pin-widgets tag folder:
    #!/usr/bin/env bash
    set -euo pipefail
    folder={{quote(folder)}}
    pinned=$(jq -r '.devDependencies["@altnovatrail/widgets"] // ""' package.json)
    if [[ "v${pinned}" != {{quote(tag)}} ]]; then
        echo "pin-widgets: package.json pins @altnovatrail/widgets ${pinned:-at no version}, not "{{quote(tag)}} >&2
        exit 1
    fi
    mapfile -t kept < <(git ls-files -- widgets/withdrawn-bundles.json ':(glob)modules/*/widgets/*')
    missing=()
    for file in widgets/SHA256SUMS "${kept[@]}"; do
        if [[ ! -f "${folder}/$(basename "$file")" ]]; then missing+=("$(basename "$file")"); fi
    done
    if ((${#missing[@]})); then
        echo "pin-widgets: the files of widgets "{{quote(tag)}}" hold no ${missing[*]}, which modules keeps" >&2
        exit 1
    fi
    for file in "${kept[@]}"; do cp "${folder}/$(basename "$file")" "$file"; done
    cp "${folder}/SHA256SUMS" widgets/SHA256SUMS
    echo "pin-widgets: widgets/ and ${#kept[@]} files of widgets "{{quote(tag)}}

# pin-module-kit and pin-canvas are what spec's xrepo ship runs by .github/pins.json once it has
# verified a release of module-kit or of canvas: the folder holds the release's SHA256SUMS, its
# signature and the files the pins name, each held to its sum. Each lays the release's file where
# the stage installs it — module-kit's binary over the one on the PATH, canvas's generator beside
# the others by its tag —, by sudo where the user may not write, so that the checks after the pin
# run the release with no rebuild, then writes its tag and sums into the Dockerfile, which the next
# rebuild installs from. Each refuses, before it writes anything, a tag that is no vX.Y.Z and a file
# the folder lacks or holds otherwise than its SHA256SUMS lists; the same tag writes the same again.
# A pin of module-kit taken back leaves the container on its binary, which _pinned-module-kit then
# names: a rebuild, or pin-module-kit of the tag before, lays the pinned one again.
# Raise module-kit's CLI to a release, from a folder of its verified files.
pin-module-kit tag folder:
    #!/usr/bin/env bash
    set -euo pipefail
    tag={{quote(tag)}}
    folder={{quote(folder)}}
    if ! [[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
        echo "pin-module-kit: ${tag} is no tag vX.Y.Z of a release of module-kit" >&2
        exit 1
    fi
    if ! installed=$(command -v module-kit); then
        echo "pin-module-kit: there is no module-kit on the PATH to lay the release over; the stage toolchain-core installs it" >&2
        exit 1
    fi
    arch=$(dpkg --print-architecture)
    if [[ "$arch" != amd64 && "$arch" != arm64 ]]; then
        echo "pin-module-kit: module-kit has no linux binary for ${arch}" >&2
        exit 1
    fi
    amd64=$({{quote(just_executable())}} _listed "$folder" "module-kit_${tag}_linux_amd64")
    arm64=$({{quote(just_executable())}} _listed "$folder" "module-kit_${tag}_linux_arm64")
    work=$(mktemp -d)
    trap 'rm -rf "$work"' EXIT
    install -m 0755 "${folder}/module-kit_${tag}_linux_${arch}" "${work}/module-kit"
    version=$("${work}/module-kit" --version | sed -n 1p) || true
    if [ "$version" != "module-kit ${tag}" ]; then
        echo "pin-module-kit: the binary of ${tag} says \"${version}\", not module-kit ${tag}" >&2
        exit 1
    fi
    for name in MODULE_KIT_VERSION MODULE_KIT_SHA256_AMD64 MODULE_KIT_SHA256_ARM64; do
        {{quote(just_executable())}} _dockerfile-arg .devcontainer/Dockerfile "$name" > /dev/null
    done
    {{quote(just_executable())}} _lay "${work}/module-kit" "$installed" 0755
    {{quote(just_executable())}} _set-args .devcontainer/Dockerfile "MODULE_KIT_VERSION=${tag}" \
        "MODULE_KIT_SHA256_AMD64=${amd64}" "MODULE_KIT_SHA256_ARM64=${arm64}"
    {{quote(just_executable())}} _pinned-module-kit
    echo "pin-module-kit: module-kit ${tag} in .devcontainer/Dockerfile and at ${installed}"

# Raise canvas's generator of synthetic samples to a release, from a folder of its verified files.
pin-canvas tag folder:
    #!/usr/bin/env bash
    set -euo pipefail
    tag={{quote(tag)}}
    folder={{quote(folder)}}
    lib={{quote(canvas_lib)}}
    if ! [[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
        echo "pin-canvas: ${tag} is no tag vX.Y.Z of a release of canvas" >&2
        exit 1
    fi
    if [ -L "$lib" ] || [ ! -d "$lib" ]; then
        echo "pin-canvas: ${lib} is no folder to lay the generator in; the stage toolchain installs it" >&2
        exit 1
    fi
    name="synthetic-module_${tag}.mjs"
    sum=$({{quote(just_executable())}} _listed "$folder" "$name")
    for arg in CANVAS_VERSION CANVAS_SYNTHETIC_SHA256; do
        {{quote(just_executable())}} _dockerfile-arg .devcontainer/Dockerfile "$arg" > /dev/null
    done
    {{quote(just_executable())}} _lay "${folder}/${name}" "${lib}/${name}" 0644
    {{quote(just_executable())}} _set-args .devcontainer/Dockerfile "CANVAS_VERSION=${tag}" "CANVAS_SYNTHETIC_SHA256=${sum}"
    {{quote(just_executable())}} _generator > /dev/null
    echo "pin-canvas: canvas ${tag} in .devcontainer/Dockerfile and at ${lib}/${name}"

# The sum of a file of a release, printed once SHA256SUMS in the folder lists it once, by 64
# lowercase hexadecimal digits, and the folder holds the file, a regular one with that sum.
[private]
_listed folder name:
    #!/usr/bin/env bash
    set -euo pipefail
    folder={{quote(folder)}}
    name={{quote(name)}}
    if [ -L "${folder}/SHA256SUMS" ] || [ ! -f "${folder}/SHA256SUMS" ]; then
        echo "_listed: ${folder} holds no SHA256SUMS" >&2
        exit 1
    fi
    listed=$(awk -v name="$name" '$2 == name || $2 == "*" name { print $1 }' "${folder}/SHA256SUMS")
    count=$(grep -c . <<< "$listed" || true)
    if [ "$count" -ne 1 ] || ! [[ "$listed" =~ ^[0-9a-f]{64}$ ]]; then
        echo "_listed: SHA256SUMS lists ${name} not once by a sha256 but ${count} times" >&2
        exit 1
    fi
    if [ -L "${folder}/${name}" ] || [ ! -f "${folder}/${name}" ]; then
        echo "_listed: ${folder} holds no file ${name}" >&2
        exit 1
    fi
    sum=$(sha256sum < "${folder}/${name}" | cut -d ' ' -f 1)
    if [ "$sum" != "$listed" ]; then
        echo "_listed: ${name} is ${sum}, and SHA256SUMS lists ${listed}" >&2
        exit 1
    fi
    echo "$listed"

# Each `ARG <name>=<value>` given written into a Dockerfile that sets each once, all of them or,
# when one is not set once or a value is no tag or sum, none.
[private]
[positional-arguments]
_set-args dockerfile +args:
    #!/usr/bin/env bash
    set -euo pipefail
    dockerfile=$1
    shift
    script=()
    for arg in "$@"; do
        name=${arg%%=*} value=${arg#*=}
        {{quote(just_executable())}} _dockerfile-arg "$dockerfile" "$name" > /dev/null
        if ! [[ "$name" =~ ^[A-Z0-9_]+$ && "$value" =~ ^(v[0-9]+\.[0-9]+\.[0-9]+|[0-9a-f]{64})$ ]]; then
            echo "_set-args: ${arg} is no ARG with a tag or a sha256" >&2
            exit 1
        fi
        script+=(-e "s/^ARG ${name}=.*$/ARG ${name}=${value}/")
    done
    sed -i "${script[@]}" "$dockerfile"

# A file laid over another of the stage, with the mode given: by sudo where the user may not write
# there, as in the folders the Dockerfile installs into.
[private]
_lay from to mode:
    #!/usr/bin/env bash
    set -euo pipefail
    to={{quote(to)}}
    if [ -w "$(dirname "$to")" ] && { [ ! -e "$to" ] || [ -w "$to" ]; }; then
        install -m {{quote(mode)}} {{quote(from)}} "$to"
    else
        sudo -n install -m {{quote(mode)}} {{quote(from)}} "$to"
    fi

# The remote of sim that pin-sim reads the tags of; the tests name a repository of their own.
sim_remote := env("SIM_REMOTE", "https://github.com/altnovatrail/sim")

# spec's xrepo ship runs this by .github/pins.json on a release of sim, of which it needs no file:
# SIM_TAG and SIM_COMMIT of ci.yml are the tag and the commit it is on, read by git ls-remote as
# the job "Gate" reads them. It refuses, before it writes anything, a tag that is no vX.Y.Z or that
# sim does not have; the same tag writes the same again.
# Raise the gate of sim in ci.yml to a release, by its tag and its commit.
pin-sim tag folder:
    #!/usr/bin/env bash
    set -euo pipefail
    tag={{quote(tag)}}
    ci=.github/workflows/ci.yml
    if ! [[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
        echo "pin-sim: ${tag} is no tag vX.Y.Z of a release of sim" >&2
        exit 1
    fi
    if ! tags=$(GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1 GIT_TERMINAL_PROMPT=0 \
        git ls-remote {{quote(sim_remote)}} "refs/tags/${tag}" "refs/tags/${tag}^{}"); then
        echo "pin-sim: the tags of sim cannot be read" >&2
        exit 1
    fi
    tagged=$(awk -v ref="refs/tags/${tag}^{}" '$2 == ref { print $1 }' <<< "$tags")
    if [ -z "$tagged" ]; then
        tagged=$(awk '{ print $1 }' <<< "$tags")
    fi
    if ! [[ "$tagged" =~ ^[0-9a-f]{40}$ ]]; then
        echo "pin-sim: sim has no tag ${tag}" >&2
        exit 1
    fi
    for name in SIM_TAG SIM_COMMIT; do
        count=$(grep -cE "^[[:space:]]*${name}:[[:space:]]" "$ci" || true)
        if [ "$count" -ne 1 ]; then
            echo "pin-sim: ${ci} sets ${name} not once but ${count} times" >&2
            exit 1
        fi
    done
    sed -i -E -e "s/^([[:space:]]*SIM_TAG:[[:space:]]*).*$/\1${tag}/" \
        -e "s/^([[:space:]]*SIM_COMMIT:[[:space:]]*).*$/\1${tagged}/" "$ci"
    echo "pin-sim: sim ${tag} at ${tagged} in ${ci}"

# The tests run this same just, and the module-kit on the PATH: the toolchain stage's. Those of
# eval-check run spec's sample-check too, from the spec/ submodule, which installs its tools from
# their lock file through npm once, as docs-check-repo does.
# Run the tests of the recipes.
test:
    JUST={{quote(just_executable())}} node --test 'test/*.test.mjs'

# The TypeScript of tools/tasks, the writer of tasks, which draws a module's pictures with
# picture-kit and never enters a module's package. Its packages are those package-lock.json pins,
# run from where npm ci puts them: nothing is fetched on the fly. The four tasks- recipes are what
# the job "Tasks" of ci.yml runs, by the Node of toolchain-core, the one package.json's engines
# names.
tasks_bin := "node_modules/.bin"

# Fail on code Biome would format or flag, on a type error, and on font files that are not those
# tools/tasks/fonts.ts pins. The check of the fonts reads the files there are, not the network.
# Check the TypeScript of tools/tasks and its fonts.
tasks-lint: _tasks-install
    {{ tasks_bin }}/biome ci
    {{ tasks_bin }}/tsc -p tsconfig.json
    node tools/tasks/fonts.ts --check

# The report goes to coverage/lcov.info, and the job "Tasks coverage" of ci.yml sends it to
# Codecov, whose codecov/patch holds the changed lines to 90 %.
# Run the tests of tools/tasks, with their coverage.
tasks-test: _tasks-install
    mkdir -p coverage
    rm -f coverage/lcov.info
    node --test --experimental-test-coverage --test-coverage-include='tools/tasks/**' \
        --test-coverage-include='tools/widgets/**' \
        --test-coverage-exclude='tools/tasks/**/*.test.ts' --test-coverage-exclude='tools/widgets/**/*.test.ts' \
        --test-reporter=spec --test-reporter-destination=stdout \
        --test-reporter=lcov --test-reporter-destination=coverage/lcov.info \
        'tools/tasks/**/*.test.ts' 'tools/widgets/**/*.test.ts'

# Of the packages the writer draws with, only picture-kit is no tool of development; Dependabot's
# alerts tell of the tools. npm audit reads the lock file and asks the registry, and installs
# nothing.
# Fail on a published advisory, high or above, for a package that is no tool of development.
tasks-vuln:
    npm audit --omit=dev --audit-level=high

# First every package of package-lock.json, the tools of development too, against spec's list of
# licenses and the exceptions licenses.json names, by spec's licenses-check-repo at the tag spec/
# is on; it installs nothing. Then each package of @altnovatrail in the lock file against the
# signature of its release, by spec's release-verify-npm, which reads Sigstore, the registry and
# GitHub: spec/ has to be checked out and the network reachable. It runs on every pull request,
# those that change the lock file among them. The font is no package: tools/tasks/fonts.ts holds
# its files and its license to their sums.
# Check the licenses of the npm packages and the signature of each package of @altnovatrail.
tasks-licenses:
    {{ quote(just_executable()) }} -f spec/justfile licenses-check-repo package-lock.json licenses.json
    {{ quote(just_executable()) }} -f spec/justfile release-verify-npm package-lock.json

# After a move to another commit of the font, whose sums tools/tasks/fonts.ts pins; the files come
# from GitHub, so the network has to be reachable.
# Fetch the font files of tools/tasks/fonts/ anew and check them against their sums.
tasks-fonts:
    node tools/tasks/fonts.ts

# The writer of tasks on a module: its source is sources/<module>/, the module modules/<module>/.
# build writes into the module's tasks/ and media/pictures/ the tasks the author found good on their
# present text, removes from those two folders what no such task writes, writes the source's
# pictures.lock.json, and retires the tasks the author dropped; build --check builds again, writes
# nothing, and fails on every file that is not byte for byte what the source gives; build --all
# <folder> writes every task into folder, for the review. gates runs the gates over the source and
# prints its report, --topic <topic> of one topic and --json as JSON, and fails on a finding of a
# task the author found good; --topic <topic> --agent <agent>, of the writer at work on the topic,
# adds each text of a task it has not recorded yet, with what refused it, to the source's
# attempts/<topic>.jsonl; MATHTRAIL_EXAMPLES, where it names the folder content/examples of
# mathtrail-standalone, adds MathTrail's tasks of the module's grades to what the tasks are compared
# with.
# review serves the review page on http://127.0.0.1:5181 alone, --port <port> on another port: every
# task as the learner sees it, with the gates' findings, and the author's verdict on it filed into
# the source's review/<topic>.json; it runs until it is stopped. stamp <file> [<id> ...], of a file
# of the source's topics/, writes the sha256 of tools/tasks/prompts/write.md and of the topic's idea
# into made.prompt and made.idea of the tasks a writer has just put there, or of those IDs. learner
# --topic <topic> [--whole] <folder> [<id> ...] writes into a new folder what the learner sees of each task of the
# topic, for the blind solve of G10 — 001/, 002/, … with statement.txt, options.txt and the PNG of
# the statement and of the picture options —, and the map of the numbers to the tasks beside it,
# <folder>.map.json, --whole the key, the solution and the texts that help too, for G17. record
# <results.json> --agent <agent> [--map <map.json>] writes the results the agents of
# tools/tasks/prompts/blind.md, originality.md or help.md answered into gates.blind,
# gates.originality or gates.help of their tasks, each on the text the agent judged, and into the
# topic's record of attempts. spent --topic <topic> --agent <agent> --work <work> --tokens <n>
# [--tool-uses <n>] [--seconds <n>] adds to that record what an agent's run on the topic took, and
# attempts [--topic <topic>] [--json] reports from it what a good task costs and what each gate
# refuses. techniques draws the picture
# of each technique from the source's techniques.json into the module's media/techniques/, and
# refuses a catalog that does not name each picture as its drawing gives it; techniques --check draws
# again, writes nothing, and fails on every picture that is not byte for byte what the source gives.
# Build, gate, review, stamp, view, record, count or draw the techniques of a module from its source.
[positional-arguments]
tasks command module *options:
    #!/usr/bin/env bash
    set -euo pipefail
    case "$1" in
        build) program=tools/tasks/convert.ts ;;
        gates) program=tools/tasks/gates/main.ts ;;
        review) program=tools/tasks/page/server.ts ;;
        stamp) program=tools/tasks/stamp.ts ;;
        learner) program=tools/tasks/learner.ts ;;
        record) program=tools/tasks/record.ts ;;
        attempts | spent) program=tools/tasks/attempts.ts ;;
        techniques) program=tools/tasks/techniques.ts ;;
        translate) program=tools/tasks/translate.ts ;;
        *) echo "tasks: the command is build, gates, review, stamp, learner, record, attempts, spent, techniques or translate, not \"$1\"" >&2; exit 2 ;;
    esac
    if [ ! -d "sources/$2" ] || [ ! -d "modules/$2" ]; then
        echo "tasks: $2 needs a source sources/$2/ and a module modules/$2/" >&2
        exit 2
    fi
    if [ "$1" = stamp ] && [ $# -lt 3 ]; then
        echo "tasks: stamp $2 needs a file of tasks of sources/$2/topics/" >&2
        exit 2
    fi
    if [ "$1" = translate ] && { [ $# -lt 3 ] || [[ "$3" == -* ]]; }; then
        echo "tasks: translate $2 needs a language, as ru, before its options" >&2
        exit 2
    fi
    if [ "$1" = record ] && [ $# -lt 3 ]; then
        echo "tasks: record $2 needs a file of the results of an AI gate" >&2
        exit 2
    fi
    {{ quote(just_executable()) }} _tasks-install
    if [ "$1" = stamp ]; then
        exec node "$program" "sources/$2/topics/$3" "${@:4}"
    fi
    if [ "$1" = record ]; then
        exec node "$program" "sources/$2" "${@:3}"
    fi
    if [ "$1" = spent ]; then
        exec node "$program" spent "sources/$2" "${@:3}"
    fi
    if [ "$1" = attempts ]; then
        exec node "$program" report "sources/$2" "modules/$2" "${@:3}"
    fi
    if [ "$1" = translate ]; then
        exec node "$program" --source "sources/$2" "${@:4}" "modules/$2" "$3"
    fi
    node "$program" "sources/$2" "modules/$2" "${@:3}"

# What the job "Tasks" of ci.yml runs on the sources: for each module with a folder in sources/,
# build --check — the module holds what its source gives, and no task without the author's verdict
# good on its present text —, its gates, and, where the source draws its techniques, techniques
# --check. A failure does not stop the others; the recipe exits
# with the greatest status of them. A folder with no module of its name, sources/olympiad-tasks/,
# holds the rules of a course, which the sources of its modules follow, and no task.
# Check every module's tasks against its source, and run its gates.
tasks-sources:
    #!/usr/bin/env bash
    set -uo pipefail
    shopt -s nullglob
    sources=(sources/*/)
    if [ ${#sources[@]} -eq 0 ]; then
        echo "sources/: no sources yet"
        exit 0
    fi
    worst=0
    keep() { if [ "$1" -gt "$worst" ]; then worst=$1; fi; }
    for source in "${sources[@]}"; do
        module=$(basename "$source")
        if [ ! -d "modules/$module" ]; then
            echo "== sources/$module/: no module modules/$module/, so no tasks to check"
            continue
        fi
        echo "== just tasks build $module --check"
        {{ quote(just_executable()) }} tasks build "$module" --check; keep $?
        echo "== just tasks gates $module"
        {{ quote(just_executable()) }} tasks gates "$module"; keep $?
        if [ -f "sources/$module/techniques.json" ]; then
            echo "== just tasks techniques $module --check"
            {{ quote(just_executable()) }} tasks techniques "$module" --check; keep $?
        fi
    done
    exit "$worst"

# Install the packages from package-lock.json, again whenever package.json or the lock file changes:
# the stamp holds their hashes. Package scripts never run: .npmrc sets ignore-scripts, and the flag
# says it again.
[private]
_tasks-install:
    #!/usr/bin/env bash
    set -euo pipefail
    stamp=node_modules/.installed-from
    wanted="$(sha256sum package.json package-lock.json)"
    if [[ ! -f "$stamp" || "$(cat "$stamp")" != "$wanted" ]]; then
        npm ci --ignore-scripts --no-audit --no-fund
        printf '%s\n' "$wanted" > "$stamp"
    fi
