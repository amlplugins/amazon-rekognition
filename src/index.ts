/**
 * @amlplugins/amazon-rekognition
 *
 * Thin namespaced re-export of the native @aws-sdk/client-rekognition SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Amazon Rekognition — image and video analysis: labels, faces, celebrities, moderation, OCR.
 */

import * as _sdk from "@aws-sdk/client-rekognition";
export * from "@aws-sdk/client-rekognition";
export { _sdk as sdk };
export default _sdk;
