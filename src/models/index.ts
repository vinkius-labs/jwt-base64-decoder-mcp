import { defineModel } from '@mcpfusion/core';

export const JwtResponseModel = defineModel('JwtResponse', (m) => {
    m.casts({
        success: m.boolean('Success flag'),
        header: m.string('JWT Header'),
        payload: m.string('JWT Payload'),
        isExpired: m.boolean('Is token expired'),
        expiresAt: m.string('Expiration date'),
        error: m.string('Optional error')
    });
});

export const Base64ResponseModel = defineModel('Base64Response', (m) => {
    m.casts({
        success: m.boolean('Success flag'),
        result: m.string('Decoded string result'),
        error: m.string('Optional error')
    });
});
