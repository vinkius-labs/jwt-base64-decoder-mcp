import { f } from '../../mcpfusion.js';
import { JwtResponsePresenter, Base64ResponsePresenter } from '../../views/index.js';
import { decodeJwt, decodeBase64 } from '../../engine/logic.js';

export const decodeJwtTool = f.action('decode_jwt_token')
    .describe('Decodes a JWT token deterministically. Extracts the header, payload, and calculates the exact expiration date.')
    .instructions('Use this tool to decode a Base64-encoded string. Pass the raw Base64 text and receive the decoded content.')
    .withString('token', 'The JWT string.')
    .returns(JwtResponsePresenter)
    .handle(async (i) => await decodeJwt(i.token));

export const decodeBase64Tool = f.action('decode_base64_string')
    .describe('Decodes any Base64 string deterministically into UTF-8 text.')
    .instructions('Use this tool to decode a JWT token into its header and payload components. Pass the raw JWT string and receive the parsed JSON without any signature verification.')
    .withString('encodedStr', 'The Base64 string.')
    .returns(Base64ResponsePresenter)
    .handle(async (i) => await decodeBase64(i.encodedStr));
