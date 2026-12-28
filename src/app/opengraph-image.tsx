import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export const alt = 'Sameer Verma — AI Engineer & Full-Stack Developer';
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: '#0a0a0f',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'sans-serif',
                    border: '12px solid #00f5ff',
                }}
            >
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundImage: 'radial-gradient(circle at center, rgba(0, 245, 255, 0.15) 0%, transparent 70%)',
                    }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1 }}>
                    <h1
                        style={{
                            fontSize: '84px',
                            fontWeight: 800,
                            color: '#e2e8f0',
                            margin: '0 0 24px 0',
                            letterSpacing: '-0.04em',
                        }}
                    >
                        Yeah, I Built That.
                    </h1>
                    <p
                        style={{
                            fontSize: '36px',
                            color: '#00f5ff',
                            margin: '0',
                            fontFamily: 'monospace',
                            letterSpacing: '0.02em',
                        }}
                    >
                        Sameer Verma · AI Engineer
                    </p>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
