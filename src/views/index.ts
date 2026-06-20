import { createPresenter, ui } from '@mcpfusion/core';
import { JwtResponseModel, Base64ResponseModel } from '../models/index.js';

export const JwtResponsePresenter = createPresenter('JwtResponse')
  .schema(JwtResponseModel as any)
  .rules(['Display the decoded JWT result.'])
  .ui((data: any) => {
      if (!data.success) return [ui.markdown(`❌ **Error:** ${data.error}` as string)];
      return [
        ui.markdown(`✅ **JWT Decoded Successfully!**\n\n- **Status:** ${data.isExpired ? '🔴 EXPIRED' : '🟢 ACTIVE'}\n- **Expires At:** ${data.expiresAt}` as string),
        ui.markdown(`**Header:**\n\`\`\`json\n${data.header}\n\`\`\`` as string),
        ui.markdown(`**Payload:**\n\`\`\`json\n${data.payload}\n\`\`\`` as string)
      ];
  });

export const Base64ResponsePresenter = createPresenter('Base64Response')
  .schema(Base64ResponseModel as any)
  .rules(['Display the decoded base64 result.'])
  .ui((data: any) => {
      if (!data.success) return [ui.markdown(`❌ **Error:** ${data.error}` as string)];
      return [ui.markdown(`✅ **Base64 Decoded!**\n\n\`\`\`text\n${data.result}\n\`\`\`` as string)];
  });
