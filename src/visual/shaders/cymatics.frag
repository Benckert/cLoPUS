precision mediump float;

uniform float uModeN;
uniform float uModeM;
uniform float uAmplitude;
uniform float uPatternScale;
uniform float uEdgeSharpness;
uniform float uColorTemp;
uniform float uInstability;
uniform float uTime;
uniform vec3 uColorBg;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
uniform vec3 uColorAccent;

varying vec2 vTextureCoord;

#define PI 3.14159265359

float chladni(vec2 p, float n, float m) {
    return cos(n * PI * p.x) * cos(m * PI * p.y)
         - cos(m * PI * p.x) * cos(n * PI * p.y);
}

void main() {
    vec2 uv = vTextureCoord * 2.0 - 1.0;
    uv *= uPatternScale;

    // Add instability
    float noise = sin(uv.x * 10.0 + uTime) * cos(uv.y * 8.0 - uTime * 0.7);
    uv += noise * uInstability * 0.05;

    // Two Chladni patterns blended
    float pattern1 = chladni(uv, uModeN, uModeM);
    float pattern2 = chladni(uv, uModeM + 1.0, uModeN + 0.5);
    float pattern = mix(pattern1, pattern2, 0.3 + 0.2 * sin(uTime * 0.5));

    // Sharpen nodal lines
    float sharpened = pow(abs(pattern), 1.0 / uEdgeSharpness);
    sharpened *= uAmplitude;

    // Color mapping
    vec3 color = uColorBg;
    color = mix(color, uColorPrimary, smoothstep(0.0, 0.3, sharpened));
    color = mix(color, uColorSecondary, smoothstep(0.3, 0.6, sharpened));
    color = mix(color, uColorAccent, smoothstep(0.6, 0.9, sharpened));

    // Warm/cool shift based on spectral centroid
    color = mix(color, color * vec3(1.1, 0.95, 0.85), uColorTemp);

    // Vignette
    float dist = length(vTextureCoord - 0.5) * 1.4;
    color *= 1.0 - dist * dist * 0.5;

    gl_FragColor = vec4(color, 1.0);
}
