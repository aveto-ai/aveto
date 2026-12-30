# Aveto Examples (Seeded Verification Traps)

These example repositories demonstrate failure modes where upstream coding agents report `success: true`, while **Aveto (AVE)** deterministically catches the failure and packs verifiable proof:

1. **`ui-overflow/`** *(planned for v0.1)* — Unit tests pass 100%, but an emoji/CJK string overflows a button/caption container. Caught by `@aveto/proof-bundle` dual-branch Playwright visual & DOM layout diff.
2. **`reward-hacking-tests/`** *(planned for v0.2)* — An agent makes a failing test suite "green" by adding `it.skip` and weakening a matcher. Caught and hard-blocked by `@aveto/verifier`'s Anti-Test-Cheating Gate.
3. **`breaking-api-contract/`** *(planned for v0.2)* — An agent silently renames a response field in an API endpoint. Caught by schema contract diffing and call-graph blast-radius slicing.
