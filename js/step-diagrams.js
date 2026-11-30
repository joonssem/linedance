/**
 * 초등 5학년 라인댄스 스텝 카드용 발자국 단계별 SVG 생성기 (js/step-diagrams.js)
 * - 왼발(L): 민트(#009e7e), 오른발(R): 오렌지(#ff7828)로 직관적 구분
 * - 초경량 인라인 SVG (외부 이미지 파일 0KB)
 */

(function () {
  "use strict";

  /**
   * 발자국 1개(앞발바닥 + 뒤꿈치) SVG 그룹 생성
   * @param {Object} opts
   * @param {number} opts.x 중심 x
   * @param {number} opts.y 중심 y
   * @param {"L"|"R"} opts.side 왼발 또는 오른발
   * @param {number} [opts.rot=0] 회전 각도(deg)
   * @param {string} [opts.step=""] 발자국 위 번호(예: "1", "2")
   * @param {boolean} [opts.ghost=false] 시작 위치(흐리게 표시)
   * @param {"heel"|"toe"|""} [opts.highlight=""] 뒤꿈치/발끝 강조
   */
  function foot({ x, y, side, rot = 0, step = "", ghost = false, highlight = "" }) {
    const isLeft = side === "L";
    const fill = isLeft ? "#009e7e" : "#ff7828";
    const stroke = isLeft ? "#00745c" : "#c8520b";
    const opacity = ghost ? 0.28 : 0.94;
    const mirror = isLeft ? 1 : -1;

    // 발 앞부분(볼)과 뒤꿈치(힐)를 실제 발자국 곡선으로 표현
    const soleColor = highlight === "heel" ? "#d6e5e2" : fill;
    const heelColor = highlight === "toe" ? "#d6e5e2" : fill;

    const badge = step
      ? `<circle cx="0" cy="-6" r="10" fill="#ffffff" stroke="${stroke}" stroke-width="1.8" />
         <text x="0" y="-2.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="${stroke}">${step}</text>`
      : `<text x="0" y="-3" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">${side}</text>`;

    return `
      <g transform="translate(${x}, ${y}) rotate(${rot})" opacity="${opacity}">
        <g transform="scale(${mirror}, 1)">
          <!-- 앞발바닥 -->
          <path d="M -8,-2 C -10,-15 -6,-26 1,-26 C 8,-26 10,-14 7,-2 C 5,3 -6,3 -8,-2 Z"
                fill="${soleColor}" stroke="${stroke}" stroke-width="1.4" />
          <!-- 뒤꿈치 -->
          <path d="M -6,6 C -7,15 -5,22 0,22 C 6,22 7,15 5,6 C 3,3 -4,3 -6,6 Z"
                fill="${heelColor}" stroke="${stroke}" stroke-width="1.4" />
        </g>
        ${badge}
      </g>
    `;
  }

  function legendSvg() {
    return `
      <g transform="translate(16, 14)">
        <rect x="0" y="0" width="188" height="24" rx="12" fill="#f4f8f7" stroke="#dce8e5" />
        <circle cx="16" cy="12" r="5.5" fill="#009e7e" />
        <text x="27" y="16" font-size="11" font-weight="700" fill="#1c2b29">왼발 (L)</text>
        <circle cx="94" cy="12" r="5.5" fill="#ff7828" />
        <text x="105" y="16" font-size="11" font-weight="700" fill="#1c2b29">오른발 (R)</text>
      </g>
    `;
  }

  let uidCounter = 0;

  function makeArrows() {
    uidCounter += 1;
    const mintId = `arrow-mint-${uidCounter}`;
    const orangeId = `arrow-orange-${uidCounter}`;
    const defs = `
      <defs>
        <marker id="${mintId}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#009e7e" />
        </marker>
        <marker id="${orangeId}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#ff7828" />
        </marker>
      </defs>
    `;
    return { defs, mint: `url(#${mintId})`, orange: `url(#${orangeId})` };
  }

  // 1. 그레이프바인 (4박자 옆 이동)
  function grapevineSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 215" role="img" aria-label="그레이프바인 4단계 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#546a67">오른쪽 이동 (4박자) →</text>

        <!-- 시작 위치 -->
        <text x="66" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#546a67">시작</text>
        ${foot({ x: 52, y: 112, side: "L", ghost: true })}
        ${foot({ x: 80, y: 112, side: "R", ghost: true })}

        <!-- 이동 화살표 -->
        <path d="M 94 112 Q 130 84 166 106" fill="none" stroke="#ff7828" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.orange}" />
        <path d="M 62 132 Q 145 178 238 148" fill="none" stroke="#009e7e" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.mint}" />
        <path d="M 196 112 Q 266 78 338 106" fill="none" stroke="#ff7828" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.orange}" />
        <path d="M 272 142 Q 350 156 426 122" fill="none" stroke="#009e7e" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.mint}" />

        <!-- 1박: 오른발 옆으로 -->
        ${foot({ x: 182, y: 112, side: "R", step: "1" })}
        <text x="182" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="#c8520b">1. 오른발 옆</text>

        <!-- 2박: 왼발 뒤로 교차 -->
        ${foot({ x: 256, y: 138, side: "L", rot: 14, step: "2" })}
        <text x="256" y="198" text-anchor="middle" font-size="11" font-weight="800" fill="#00745c">2. 왼발 뒤 교차</text>

        <!-- 3박: 오른발 다시 옆으로 -->
        ${foot({ x: 356, y: 112, side: "R", step: "3" })}
        <text x="356" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="#c8520b">3. 오른발 옆</text>

        <!-- 4박: 왼발 모으기(터치) -->
        ${foot({ x: 444, y: 112, side: "L", step: "4" })}
        ${foot({ x: 472, y: 112, side: "R", ghost: true })}
        <text x="458" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="#00745c">4. 왼발 톡(모으기)</text>
      </svg>
    `;
  }

  // 2. 힐-토 스텝 (발뒤꿈치 앞 / 발끝 뒤)
  function heelToeSvg() {
    return `
      <svg viewBox="0 0 540 210" role="img" aria-label="힐-토 스텝 발자국 도식">
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#546a67">뒤꿈치(Heel) → 발끝(Toe)</text>

        <!-- 패널 1: 1박자 Heel -->
        <rect x="20" y="48" width="155" height="146" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="97" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">1박자: 힐 (뒤꿈치 앞)</text>
        ${foot({ x: 74, y: 132, side: "L" })}
        ${foot({ x: 118, y: 102, side: "R", step: "1", highlight: "heel" })}
        <circle cx="118" cy="116" r="10" fill="none" stroke="#ff7828" stroke-width="2.2" stroke-dasharray="3 2" />
        <text x="97" y="182" text-anchor="middle" font-size="10.5" fill="#546a67">오른발 뒤꿈치만 바닥에 톡!</text>

        <!-- 패널 2: 2박자 Toe -->
        <rect x="192" y="48" width="155" height="146" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="270" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">2박자: 토 (발끝 뒤)</text>
        ${foot({ x: 246, y: 118, side: "L" })}
        ${foot({ x: 292, y: 146, side: "R", step: "2", highlight: "toe" })}
        <circle cx="292" cy="134" r="10" fill="none" stroke="#ff7828" stroke-width="2.2" stroke-dasharray="3 2" />
        <text x="270" y="182" text-anchor="middle" font-size="10.5" fill="#546a67">오른발 끝을 뒤로 톡!</text>

        <!-- 패널 3: 3~4박자 제자리 & 왼발 교대 -->
        <rect x="364" y="48" width="155" height="146" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="442" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">3~4박자: 제자리·교대</text>
        ${foot({ x: 420, y: 112, side: "L", step: "3", highlight: "heel" })}
        ${foot({ x: 462, y: 132, side: "R" })}
        <text x="442" y="182" text-anchor="middle" font-size="10.5" fill="#546a67">같은 방법으로 왼발도 반복!</text>
      </svg>
    `;
  }

  // 3. 브이 스텝 & 피벗 턴
  function vStepPivotSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 220" role="img" aria-label="브이 스텝과 피벗 턴 발자국 도식">
        ${a.defs}
        ${legendSvg()}

        <!-- 좌측: 브이 스텝 -->
        <rect x="16" y="48" width="248" height="158" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="140" y="68" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1c2b29">브이 스텝 (V-Step · 4박자)</text>
        <!-- V자 가이드 점선 -->
        <path d="M 122 162 L 82 104 M 158 162 L 198 104" stroke="#b9d6cf" stroke-width="2.5" stroke-dasharray="5 4" />
        ${foot({ x: 196, y: 102, side: "R", rot: 18, step: "1" })}
        ${foot({ x: 84, y: 102, side: "L", rot: -18, step: "2" })}
        ${foot({ x: 156, y: 162, side: "R", step: "3" })}
        ${foot({ x: 124, y: 162, side: "L", step: "4" })}
        <text x="140" y="196" text-anchor="middle" font-size="10.5" fill="#546a67">앞으로 넓게 벌리고(1,2) 뒤로 모으기(3,4)</text>

        <!-- 우측: 피벗 턴 -->
        <rect x="276" y="48" width="248" height="158" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="400" y="68" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1c2b29">피벗 턴 (Pivot Turn · 180°)</text>
        ${foot({ x: 334, y: 150, side: "L", ghost: true })}
        ${foot({ x: 364, y: 112, side: "R", step: "1" })}
        <!-- 180도 회전 화살표 -->
        <path d="M 384 108 C 414 82 446 108 430 144" fill="none" stroke="#ff7828" stroke-width="2.6" marker-end="${a.orange}" />
        <text x="415" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#c8520b">180° 돌기</text>
        ${foot({ x: 462, y: 146, side: "L", rot: 180, step: "2" })}
        ${foot({ x: 490, y: 146, side: "R", rot: 180 })}
        <text x="400" y="196" text-anchor="middle" font-size="10.5" fill="#546a67">오른발 앞(1) → 두 발끝 축으로 반 바퀴(2)</text>
      </svg>
    `;
  }

  // 4. 32박자 창작 안무 공식 (4구간 발자국 요약)
  function routine32Svg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 190" role="img" aria-label="32박자 창작 안무 4구간 발자국 구성">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#546a67">8박자 × 4구간 = 32박자</text>

        <!-- A구간 -->
        <rect x="16" y="48" width="120" height="128" rx="12" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="76" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">A. 1~8박자</text>
        ${foot({ x: 52, y: 110, side: "L", rot: -10 })}
        ${foot({ x: 100, y: 110, side: "R", rot: 10 })}
        <path d="M 44 142 L 108 142" stroke="#009e7e" stroke-width="2.2" marker-start="${a.mint}" marker-end="${a.mint}" />
        <text x="76" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#546a67">좌우 이동</text>

        <!-- B구간 -->
        <rect x="146" y="48" width="120" height="128" rx="12" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="206" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">B. 9~16박자</text>
        ${foot({ x: 192, y: 98, side: "L" })}
        ${foot({ x: 220, y: 122, side: "R" })}
        <path d="M 170 92 L 170 138" stroke="#ff7828" stroke-width="2.2" marker-start="${a.orange}" marker-end="${a.orange}" />
        <text x="206" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#546a67">앞뒤 이동</text>

        <!-- C구간 -->
        <rect x="276" y="48" width="120" height="128" rx="12" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="336" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">C. 17~24박자</text>
        ${foot({ x: 320, y: 114, side: "L" })}
        ${foot({ x: 352, y: 114, side: "R" })}
        <text x="336" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#546a67">제자리 리듬</text>

        <!-- D구간 (창작!) -->
        <rect x="406" y="48" width="120" height="128" rx="12" fill="#fff3e8" stroke="#ffc999" />
        <text x="466" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c8520b">D. 25~32박자</text>
        ${foot({ x: 452, y: 114, side: "L", rot: 45 })}
        ${foot({ x: 482, y: 114, side: "R", rot: 45 })}
        <text x="466" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c8520b">창작 + 방향전환</text>
      </svg>
    `;
  }

  // 5. 8박자 리듬 발걸음 도식
  function rhythm8Svg() {
    const beats = [1, 2, 3, 4, 5, 6, 7, 8];
    const items = beats
      .map((b, i) => {
        const cx = 44 + i * 64;
        const isAccent = b === 1 || b === 5;
        const side = b % 2 === 1 ? "R" : "L";
        return `
          <rect x="${cx - 26}" y="54" width="52" height="112" rx="12" fill="${isAccent ? "#fff0e6" : "#f9fcfb"}" stroke="${isAccent ? "#ff7828" : "#dce8e5"}" stroke-width="${isAccent ? "2" : "1"}" />
          ${foot({ x: cx, y: 102, side, step: String(b) })}
          <text x="${cx}" y="154" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isAccent ? "#c8520b" : "#546a67"}">${isAccent ? "강!" : "박자"}</text>
        `;
      })
      .join("");

    return `
      <svg viewBox="0 0 540 182" role="img" aria-label="8박자 리듬 발걸음 도식">
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#c8520b">1박 · 5박에 힘주어 구호 맞추기!</text>
        ${items}
      </svg>
    `;
  }

  window.LINEDANCE_DIAGRAMS = {
    "grapevine": grapevineSvg,
    "heel-toe": heelToeSvg,
    "vstep-pivot": vStepPivotSvg,
    "routine-32": routine32Svg,
    "rhythm-8": rhythm8Svg
  };
})();
