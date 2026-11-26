import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#2a0407',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 36,
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: '#f2e5b2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#c10017',
            fontSize: 64,
            fontFamily: 'Georgia, serif',
          }}
        >
          S
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
