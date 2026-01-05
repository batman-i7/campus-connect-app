import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 18,
          background: '#1A237E',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#E8EAF6',
          borderRadius: '8px',
          fontWeight: 'bold',
          fontFamily: '"Space Grotesk"',
        }}
      >
        CC
      </div>
    ),
    {
      ...size,
    }
  )
}
