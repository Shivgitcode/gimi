# Publishing Guide

Follow these steps to publish a new version of the Gimi CLI.

## Prerequisites

- Ensure you have `npm` logged in (`npm login`).
- Ensure you have `go` installed.

## Steps

1.  **Update Code**: Make your changes to the Go code.

2.  **Build and Version**: Run the build script with the new version number. This script will:
    - Clean the `npm/bin` directory.
    - Compile the Go binaries for all platforms with the new version injected.
    - Update the version in `npm/package.json`.

    ```bash
    ./build.sh <new_version>
    # Example: ./build.sh 1.0.1
    ```

3.  **Verify Build**:
    - Check that the `npm/bin` folder contains the new binaries.
    - Check that `npm/package.json` has the updated version.

4.  **Publish**:
    Navigate to the `npm` directory and publish.

    ```bash
    cd npm
    npm publish
    ```

    *Note: The `prepublishOnly` or standard publish process will include the `bin/` directory because it is listed in the `files` array in `package.json`.*

5.  **Commit Changes**:
    Don't forget to commit the version bump and any code changes to the git repository.

    ```bash
    git add .
    git commit -m "chore: bump version to <new_version>"
    git push
    ```

## Troubleshooting "Old Version" Issues

If users report getting an old version:
1.  Ask them to run `gimi version` to check what they have.
2.  Ensure you actually ran `./build.sh <version>` before `npm publish`. If you only manually updated `package.json` without rebuilding, the old binaries were published.
3.  Ensure `npm/bin` is not empty.
