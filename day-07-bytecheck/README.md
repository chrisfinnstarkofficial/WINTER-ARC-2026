# ByteCheck · Day 7

**Learning goal** — Learn how to read a local file as a sequence of bytes in JavaScript.

Did the assignment I copied to my pen drive arrive unchanged? ByteCheck compares the original with the copy and points to the first different byte.

## Run it offline

1. Open [index.html](./index.html) on GitHub and choose **Download raw file**.
2. Open the downloaded HTML file in your browser. It needs no installation.
3. Try an example below the result panel, or choose two local files and click **Compare files**. Choosing an example clears the file selections.

## Demonstration

| Example | Expected result | Why |
| --- | --- | --- |
| CAT vs CAT | Identical contents | All three bytes match |
| CAT vs CAR | First difference at byte 3 | T is 84 and R is 82 in UTF-8 |
| CAT vs CA | Copy ends before byte 3 | The first two bytes match, then the copy ends |

Try renaming a copy without editing it. The contents will still match. Next, change one letter and save it. Even if the file size stays the same, ByteCheck can find the change.

## How the code works

- `arrayBuffer()` reads the selected file into memory. `await` waits for the read to finish.
- `Uint8Array` lets JavaScript see each byte as a number from 0 to 255.
- `check(a, b)` loops over the positions present in both files. It stops at the first mismatch. The loop counts from 0, so the screen shows `i + 1`.
- If all shared bytes match, the lengths decide the result. Two empty files match.

The examples use `TextEncoder` to turn words into bytes and call the same comparison function.

## Limits

Both files are read into memory, so the app limits each to 5 MiB. It works with any file type and sends no file data over the network. A byte position can differ from a character position because some characters use multiple bytes. Matching contents alone cannot establish who made a file or whether it is safe.

## Credit

OpenAI Codex generated the initial code and documentation and tested the JavaScript logic in Node.js.
