# Main Plan

## 1. CI/CD for Android Application

### 1.1 Automate APK Build
- **Goal:** Offload local CPU/RAM, ensure consistent builds.
- **Tool:** GitHub Actions.
- **Steps:**
    - Create `.github/workflows/android_ci.yml`.
    - Configure workflow to trigger on push to `main` branch.
    - Set up Java environment.
    - Use `gradlew assembleRelease` or `bundleRelease` command.
    - Upload generated APK/AAB as artifacts.

### 1.2 Implement Static Analysis & Linting
- **Goal:** Maintain code quality, catch common issues early.
- **Tool:** ktlint, Android Lint.
- **Steps:**
    - Add a step in GitHub Actions to run `gradlew lint`.
    - Integrate `ktlint` for Kotlin code style checks.

### 1.3 Automate Unit and Instrumentation Tests
- **Goal:** Verify functionality automatically.
- **Tool:** Gradle Test.
- **Steps:**
    - Add a step in GitHub Actions to run `gradlew test` for unit tests.
    - (Optional) Configure Firebase Test Lab or similar for instrumentation tests.

### 1.4 Versioning Strategy
- **Goal:** Manage application versions effectively.
- **Strategy:** Automate `versionCode` and `versionName` increments using GitHub Actions or a script.

### 1.5 Release Management
- **Goal:** Streamline app distribution.
- **Steps:**
    - Publish APK/AAB as GitHub Release assets.
    - Use `softprops/action-gh-release` or similar action in GitHub Actions.
    - Tag releases with semantic versioning.
