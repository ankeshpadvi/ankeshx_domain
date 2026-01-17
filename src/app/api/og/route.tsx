/**
 * 🖼️ Dynamic Open Graph Image Generator
 * Generates custom OG images for social media sharing
 */

import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const title = searchParams.get('title') || 'AnkeshX Domains'
    const description = searchParams.get('description') || 'Premium Domain Registration at Best Prices'
    const price = searchParams.get('price')

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#fff',
            backgroundImage: 'linear-gradient(to bottom right, #3b82f6, #8b5cf6)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '80px',
            }}
          >
            <div
              style={{
                fontSize: 72,
                fontWeight: 'bold',
                color: 'white',
                textAlign: 'center',
                marginBottom: '20px',
              }}
            >
              {title}
            </div>
            {description && (
              <div
                style={{
                  fontSize: 32,
                  color: 'rgba(255, 255, 255, 0.9)',
                  textAlign: 'center',
                  marginBottom: '40px',
                  maxWidth: '800px',
                }}
              >
                {description}
              </div>
            )}
            {price && (
              <div
                style={{
                  fontSize: 64,
                  fontWeight: 'bold',
                  color: '#fbbf24',
                  textAlign: 'center',
                  padding: '20px 40px',
                  backgroundColor: 'rgba(0, 0, 0, 0.3)',
                  borderRadius: '12px',
                }}
              >
                ₹{price}
              </div>
            )}
            <div
              style={{
                position: 'absolute',
                bottom: '40px',
                fontSize: 28,
                color: 'rgba(255, 255, 255, 0.8)',
              }}
            >
              ankeshx.com
            </div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    )
  } catch (e: any) {
    console.log(`${e.message}`)
    return new Response(`Failed to generate the image`, {
      status: 500,
    })
  }
}
