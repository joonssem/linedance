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

  // 6. 스텝 터치 (★ 입문 · 좌우 4박자)
  function stepTouchSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="스텝 터치 4단계 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#546a67">옆으로 딛고(1) 붙이기(2) · 반대 반복(3,4)</text>

        <!-- 오른쪽 (1~2박) -->
        <rect x="18" y="48" width="244" height="142" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="140" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">1~2박자: 오른쪽 스텝 터치 →</text>
        ${foot({ x: 64, y: 120, side: "L", ghost: true })}
        ${foot({ x: 92, y: 120, side: "R", ghost: true })}
        <path d="M 106 116 Q 146 92 184 112" fill="none" stroke="#ff7828" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.orange}" />
        <path d="M 76 134 Q 124 156 164 130" fill="none" stroke="#009e7e" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.mint}" />
        ${foot({ x: 180, y: 120, side: "L", step: "2" })}
        ${foot({ x: 210, y: 120, side: "R", step: "1" })}
        <text x="140" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">1: 오른발 옆 → 2: 왼발 옆에 톡!</text>

        <!-- 왼쪽 (3~4박) -->
        <rect x="278" y="48" width="244" height="142" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="400" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">← 3~4박자: 왼쪽 스텝 터치</text>
        ${foot({ x: 446, y: 120, side: "L", ghost: true })}
        ${foot({ x: 474, y: 120, side: "R", ghost: true })}
        <path d="M 432 116 Q 392 92 354 112" fill="none" stroke="#009e7e" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.mint}" />
        <path d="M 462 134 Q 414 156 374 130" fill="none" stroke="#ff7828" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.orange}" />
        ${foot({ x: 328, y: 120, side: "L", step: "3" })}
        ${foot({ x: 358, y: 120, side: "R", step: "4" })}
        <text x="400" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">3: 왼발 옆 → 4: 오른발 옆에 톡!</text>
      </svg>
    `;
  }

  // 7. 락 스텝 (★ 입문 · 앞뒤 체중 이동)
  function rockStepSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 210" role="img" aria-label="락 스텝 앞뒤 체중 이동 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#546a67">체중 싣기(Rock) → 되돌아오기(Recover)</text>

        <!-- 앞으로 락 -->
        <rect x="18" y="48" width="244" height="148" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="140" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">앞으로 락 스텝 (1~2박자)</text>
        ${foot({ x: 112, y: 144, side: "L", step: "2" })}
        ${foot({ x: 162, y: 144, side: "R", ghost: true })}
        ${foot({ x: 162, y: 100, side: "R", step: "1" })}
        <path d="M 188 142 L 188 102" stroke="#ff7828" stroke-width="2.4" marker-end="${a.orange}" />
        <path d="M 86 112 L 86 146" stroke="#009e7e" stroke-width="2.4" marker-end="${a.mint}" />
        <text x="140" y="184" text-anchor="middle" font-size="10.5" fill="#546a67">1: 오른발 앞 체중 → 2: 왼발로 복귀</text>

        <!-- 뒤로 락 -->
        <rect x="278" y="48" width="244" height="148" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="400" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">뒤로 락 스텝 (3~4박자)</text>
        ${foot({ x: 372, y: 108, side: "L", step: "4" })}
        ${foot({ x: 422, y: 108, side: "R", ghost: true })}
        ${foot({ x: 422, y: 152, side: "R", step: "3" })}
        <path d="M 448 110 L 448 150" stroke="#ff7828" stroke-width="2.4" marker-end="${a.orange}" />
        <path d="M 346 146 L 346 110" stroke="#009e7e" stroke-width="2.4" marker-end="${a.mint}" />
        <text x="400" y="184" text-anchor="middle" font-size="10.5" fill="#546a67">3: 오른발 뒤 체중 → 4: 왼발로 복귀</text>
      </svg>
    `;
  }

  // 8. 재즈 박스 (★★ 보통 · 네모 4박자)
  function jazzBoxSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 220" role="img" aria-label="재즈 박스 4단계 사각형 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#c8520b">앞(1) → 뒤(2) → 옆(3) → 모으기(4)</text>

        <!-- 사각형 박스 가이드 -->
        <rect x="160" y="76" width="220" height="96" rx="12" fill="#f9fcfb" stroke="#b9d6cf" stroke-width="2.2" stroke-dasharray="6 4" />

        <!-- 1박: 오른발 왼발 앞으로 크로스 -->
        ${foot({ x: 186, y: 90, side: "R", rot: -18, step: "1" })}
        <text x="108" y="88" text-anchor="end" font-size="11" font-weight="800" fill="#c8520b">1. 오른발 앞 교차</text>

        <!-- 2박: 왼발 뒤로 -->
        ${foot({ x: 186, y: 162, side: "L", step: "2" })}
        <text x="108" y="168" text-anchor="end" font-size="11" font-weight="800" fill="#00745c">2. 왼발 뒤로</text>

        <!-- 3박: 오른발 오른쪽 옆으로 -->
        ${foot({ x: 356, y: 162, side: "R", step: "3" })}
        <text x="424" y="168" text-anchor="start" font-size="11" font-weight="800" fill="#c8520b">3. 오른발 옆으로</text>

        <!-- 4박: 왼발 앞으로(또는 옆에 모으기) -->
        ${foot({ x: 356, y: 90, side: "L", step: "4" })}
        <text x="424" y="88" text-anchor="start" font-size="11" font-weight="800" fill="#00745c">4. 왼발 모으기</text>

        <!-- 순서 화살표 -->
        <path d="M 186 116 L 186 134" stroke="#009e7e" stroke-width="2.2" marker-end="${a.mint}" />
        <path d="M 216 162 L 324 162" stroke="#ff7828" stroke-width="2.2" marker-end="${a.orange}" />
        <path d="M 356 136 L 356 118" stroke="#009e7e" stroke-width="2.2" marker-end="${a.mint}" />

        <text x="270" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#546a67">네 박자 동안 발자국으로 네모(□)를 그려요!</text>
      </svg>
    `;
  }

  // 9. 셔플 스텝 (★★ 보통 · 1-&-2 빠른 3걸음)
  function shuffleSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 210" role="img" aria-label="셔플 스텝 1-앤-2 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#c8520b">구호: "원 - 앤(&amp;) - 투!" (빠른 3걸음)</text>

        <!-- 1: 오른발 -->
        <rect x="20" y="50" width="150" height="142" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="95" y="72" text-anchor="middle" font-size="12.5" font-weight="800" fill="#c8520b">1박자 (Step)</text>
        ${foot({ x: 95, y: 122, side: "R", step: "1" })}
        <text x="95" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">오른발 옆으로 살짝</text>

        <path d="M 172 122 L 190 122" stroke="#ff7828" stroke-width="2.4" marker-end="${a.orange}" />

        <!-- &: 왼발 빠르게 붙이기 -->
        <rect x="195" y="50" width="150" height="142" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="270" y="72" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00745c">&amp; 엇박자 (Ball)</text>
        ${foot({ x: 252, y: 122, side: "L", step: "&" })}
        ${foot({ x: 286, y: 122, side: "R", ghost: true })}
        <text x="270" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">왼발을 빠르게 붙이기</text>

        <path d="M 347 122 L 365 122" stroke="#009e7e" stroke-width="2.4" marker-end="${a.mint}" />

        <!-- 2: 오른발 다시 -->
        <rect x="370" y="50" width="150" height="142" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="445" y="72" text-anchor="middle" font-size="12.5" font-weight="800" fill="#c8520b">2박자 (Step)</text>
        ${foot({ x: 445, y: 122, side: "R", step: "2" })}
        <text x="445" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">오른발 다시 옆으로!</text>
      </svg>
    `;
  }

  // 10. 위브 스텝 (★★ 보통 · 옆-앞교차-옆-뒤교차)
  function weaveSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 218" role="img" aria-label="위브 스텝 4단계 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#00745c">옆(1) → 앞 교차(2) → 옆(3) → 뒤 교차(4)</text>

        <!-- 시작 -->
        <text x="56" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#546a67">시작</text>
        ${foot({ x: 44, y: 118, side: "L", ghost: true })}
        ${foot({ x: 70, y: 118, side: "R", ghost: true })}

        <!-- 화살표 -->
        <path d="M 84 118 Q 118 98 148 114" fill="none" stroke="#ff7828" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.orange}" />
        <path d="M 56 96 Q 150 48 232 82" fill="none" stroke="#009e7e" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.mint}" />
        <path d="M 180 118 Q 262 118 338 118" fill="none" stroke="#ff7828" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.orange}" />
        <path d="M 272 104 Q 362 168 432 148" fill="none" stroke="#009e7e" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.mint}" />

        <!-- 1: 오른발 옆 -->
        ${foot({ x: 164, y: 118, side: "R", step: "1" })}
        <text x="164" y="186" text-anchor="middle" font-size="11" font-weight="800" fill="#c8520b">1. 오른발 옆</text>

        <!-- 2: 왼발 앞 교차 -->
        ${foot({ x: 252, y: 88, side: "L", rot: -14, step: "2" })}
        <text x="252" y="186" text-anchor="middle" font-size="11" font-weight="800" fill="#00745c">2. 왼발 앞 교차</text>

        <!-- 3: 오른발 옆 -->
        ${foot({ x: 356, y: 118, side: "R", step: "3" })}
        <text x="356" y="186" text-anchor="middle" font-size="11" font-weight="800" fill="#c8520b">3. 오른발 옆</text>

        <!-- 4: 왼발 뒤 교차 -->
        ${foot({ x: 452, y: 146, side: "L", rot: 14, step: "4" })}
        <text x="452" y="204" text-anchor="middle" font-size="11" font-weight="800" fill="#00745c">4. 왼발 뒤 교차</text>
      </svg>
    `;
  }

  // 11. 교과서 기본 동작: 터치(Touch) & 탭(Tap)
  function touchTapSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="터치와 탭 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#546a67">체중을 싣지 않고 가볍게 톡!</text>

        <!-- 좌측: 터치 -->
        <rect x="18" y="48" width="244" height="142" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="140" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">1. 터치 (Touch)</text>
        ${foot({ x: 100, y: 126, side: "L" })}
        ${foot({ x: 146, y: 126, side: "R", ghost: true })}
        ${foot({ x: 194, y: 112, side: "R", rot: 14, step: "톡", highlight: "toe" })}
        <path d="M 158 122 Q 174 104 184 110" fill="none" stroke="#ff7828" stroke-width="2.2" stroke-dasharray="3 2" marker-end="${a.orange}" />
        <text x="140" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">앞·옆·뒤 바닥에 가볍게 댔다가 복귀</text>

        <!-- 우측: 탭 -->
        <rect x="278" y="48" width="244" height="142" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="400" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">2. 탭 (Tap)</text>
        ${foot({ x: 374, y: 126, side: "L" })}
        ${foot({ x: 422, y: 126, side: "R", step: "탭", highlight: "toe" })}
        <circle cx="422" cy="112" r="14" fill="none" stroke="#ff7828" stroke-width="2" stroke-dasharray="3 2" />
        <text x="400" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">발끝으로 바닥을 짧고 경쾌하게 톡톡!</text>
      </svg>
    `;
  }

  // 12. 교과서 기본 동작: 킥(Kick) & 훅(Hook)
  function kickHookSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="킥과 훅 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#546a67">앞으로 차기(Kick) · 정강이 앞 걸기(Hook)</text>

        <!-- 좌측: 킥 -->
        <rect x="18" y="48" width="244" height="142" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="140" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">3. 킥 (Kick)</text>
        ${foot({ x: 112, y: 140, side: "L" })}
        ${foot({ x: 158, y: 140, side: "R", ghost: true })}
        ${foot({ x: 158, y: 92, side: "R", step: "킥" })}
        <path d="M 158 134 L 158 112" stroke="#ff7828" stroke-width="2.6" marker-end="${a.orange}" />
        <text x="140" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">오른발을 앞으로 경쾌하게 뻗어 차기!</text>

        <!-- 우측: 훅 -->
        <rect x="278" y="48" width="244" height="142" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="400" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">5. 훅 (Hook)</text>
        ${foot({ x: 388, y: 132, side: "L" })}
        ${foot({ x: 426, y: 132, side: "R", ghost: true })}
        ${foot({ x: 382, y: 102, side: "R", rot: -55, step: "훅" })}
        <path d="M 426 124 Q 418 96 396 100" fill="none" stroke="#ff7828" stroke-width="2.4" marker-end="${a.orange}" />
        <text x="400" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">왼다리 정강이 앞으로 고리처럼 교차!</text>
      </svg>
    `;
  }

  // 13. 교과서 기본 동작: 시미(Shimmy)
  function shimmySvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="시미 어깨 흔들기 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#c8520b">발은 안정적으로 · 어깨는 신나게 흔들기!</text>

        <rect x="30" y="48" width="480" height="142" rx="14" fill="#fffaf5" stroke="#ffdcc6" />

        <!-- 상체(어깨) 표현 -->
        <circle cx="270" cy="84" r="14" fill="#ffe0c8" stroke="#ff7828" stroke-width="2" />
        <path d="M 218 112 Q 270 100 322 112" fill="none" stroke="#ff7828" stroke-width="6" stroke-linecap="round" />
        <!-- 왼쪽 어깨 앞뒤 화살표 -->
        <path d="M 206 94 L 206 130" stroke="#009e7e" stroke-width="2.6" marker-start="${a.mint}" marker-end="${a.mint}" />
        <text x="148" y="116" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">왼쪽 어깨 앞·뒤</text>
        <!-- 오른쪽 어깨 앞뒤 화살표 -->
        <path d="M 334 94 L 334 130" stroke="#ff7828" stroke-width="2.6" marker-start="${a.orange}" marker-end="${a.orange}" />
        <text x="394" y="116" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c8520b">오른쪽 어깨 앞·뒤</text>

        <!-- 아래쪽 안정된 두 발 -->
        ${foot({ x: 248, y: 158, side: "L" })}
        ${foot({ x: 292, y: 158, side: "R" })}
      </svg>
    `;
  }

  // 14. 교과서 기본 동작: 트리플 스텝 (Triple Step)
  function tripleStepSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="트리플 스텝 1-앤-2 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#c8520b">2박자 안에 3걸음: 오른-왼-오른 (1-&amp;-2)</text>

        <rect x="20" y="50" width="150" height="138" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="95" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">1 (오른발)</text>
        ${foot({ x: 95, y: 122, side: "R", step: "1" })}
        <text x="95" y="176" text-anchor="middle" font-size="10.5" fill="#546a67">첫 걸음 딛기</text>

        <path d="M 172 122 L 190 122" stroke="#ff7828" stroke-width="2.4" marker-end="${a.orange}" />

        <rect x="195" y="50" width="150" height="138" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="270" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">&amp; (왼발)</text>
        ${foot({ x: 270, y: 122, side: "L", step: "&" })}
        <text x="270" y="176" text-anchor="middle" font-size="10.5" fill="#546a67">빠르게 반대발 교대</text>

        <path d="M 347 122 L 365 122" stroke="#009e7e" stroke-width="2.4" marker-end="${a.mint}" />

        <rect x="370" y="50" width="150" height="138" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="445" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">2 (오른발)</text>
        ${foot({ x: 445, y: 122, side: "R", step: "2" })}
        <text x="445" y="176" text-anchor="middle" font-size="10.5" fill="#546a67">마무리 한 걸음!</text>
      </svg>
    `;
  }

  // 15. 카우보이 찰스톤 (찰스톤 스텝 + 탭-크로싱 트리플 스텝)
  function cowboyCharlestonSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 220" role="img" aria-label="카우보이 찰스톤 발자국 도식">
        ${a.defs}
        ${legendSvg()}

        <!-- 좌측: 찰스톤 스텝 -->
        <rect x="16" y="48" width="248" height="158" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="140" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">1. 찰스톤 스텝 (4박자)</text>
        ${foot({ x: 164, y: 112, side: "R", step: "1" })}
        ${foot({ x: 114, y: 96, side: "L", step: "2" })}
        ${foot({ x: 114, y: 152, side: "L", step: "3" })}
        ${foot({ x: 164, y: 164, side: "R", step: "4", highlight: "toe" })}
        <path d="M 114 118 L 114 134" stroke="#009e7e" stroke-width="2" marker-end="${a.mint}" />
        <path d="M 164 134 L 164 146" stroke="#ff7828" stroke-width="2" marker-end="${a.orange}" />
        <text x="140" y="198" text-anchor="middle" font-size="10.5" fill="#546a67">1:앞 걷기 → 2:앞 킥 → 3:뒤 걷기 → 4:뒤 터치</text>

        <!-- 우측: 탭-크로싱 트리플 스텝 -->
        <rect x="276" y="48" width="248" height="158" rx="14" fill="#fffaf5" stroke="#ffdcc6" />
        <text x="400" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">2. 탭 - 크로싱 트리플 스텝</text>
        ${foot({ x: 326, y: 132, side: "R", step: "탭", highlight: "toe" })}
        <path d="M 346 126 Q 378 96 404 114" fill="none" stroke="#ff7828" stroke-width="2.2" marker-end="${a.orange}" />
        ${foot({ x: 420, y: 114, side: "R", rot: -20, step: "1" })}
        ${foot({ x: 454, y: 134, side: "L", step: "&" })}
        ${foot({ x: 488, y: 118, side: "R", rot: -15, step: "2" })}
        <text x="400" y="198" text-anchor="middle" font-size="10.5" fill="#546a67">발끝 탭! → 앞으로 교차하며 트리플(1-&amp;-2)</text>
      </svg>
    `;
  }

  // 16. 콘티넨털 폴카 (5단계 전체 루틴 요약 발자국)
  function continentalPolkaSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="콘티넨털 폴카 5단계 루틴 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#c8520b">5단계 연결 루틴 (힐-훅 → 앞 → 뒤 → 재즈박스×2)</text>

        <!-- 1. 힐-훅-트리플 -->
        <rect x="14" y="48" width="122" height="142" rx="12" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="75" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#00745c">1. 힐-훅-트리플</text>
        ${foot({ x: 52, y: 118, side: "L" })}
        ${foot({ x: 96, y: 108, side: "R", rot: -25, step: "1", highlight: "heel" })}
        <text x="75" y="176" text-anchor="middle" font-size="10" fill="#546a67">힐 → 훅 → 트리플</text>

        <!-- 2. 앞으로 걷기-킥 -->
        <rect x="144" y="48" width="122" height="142" rx="12" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="205" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#00745c">2. 앞 걷기 - 킥</text>
        ${foot({ x: 186, y: 132, side: "L" })}
        ${foot({ x: 222, y: 102, side: "R", step: "킥" })}
        <path d="M 164 146 L 164 94" stroke="#ff7828" stroke-width="2.2" marker-end="${a.orange}" />
        <text x="205" y="176" text-anchor="middle" font-size="10" fill="#546a67">앞 3걸음 + 4박 킥!</text>

        <!-- 3. 뒤로 걷기-코스터 -->
        <rect x="274" y="48" width="122" height="142" rx="12" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="335" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#00745c">3. 뒤 걷기-코스터</text>
        ${foot({ x: 320, y: 108, side: "L" })}
        ${foot({ x: 356, y: 134, side: "R", step: "코" })}
        <path d="M 294 94 L 294 146" stroke="#009e7e" stroke-width="2.2" marker-end="${a.mint}" />
        <text x="335" y="176" text-anchor="middle" font-size="10" fill="#546a67">뒤 걷기 + 뒤·모·앞</text>

        <!-- 4~5. 재즈 박스 × 2 -->
        <rect x="404" y="48" width="122" height="142" rx="12" fill="#fff3e8" stroke="#ffc999" />
        <text x="465" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#c8520b">4~5. 재즈박스 ×2</text>
        <rect x="434" y="88" width="62" height="58" rx="8" fill="#ffffff" stroke="#ff7828" stroke-width="2" stroke-dasharray="4 3" />
        <text x="465" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#c8520b">□ × 2</text>
        <text x="465" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#c8520b">재즈박스 두 번!</text>
      </svg>
    `;
  }

  // 17. 학교체육진흥회: 스커프(Scuff) & 히치(Hitch)
  function scuffHitchSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="스커프와 히치 동작 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#546a67">바닥 스치기(Scuff) → 무릎 들기(Hitch)</text>

        <!-- 좌측: 스커프 -->
        <rect x="18" y="48" width="244" height="142" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="140" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">스커프 (Scuff · 바닥 스치기)</text>
        ${foot({ x: 106, y: 128, side: "L" })}
        ${foot({ x: 158, y: 146, side: "R", ghost: true })}
        ${foot({ x: 158, y: 98, side: "R", step: "쓱", highlight: "heel" })}
        <path d="M 158 144 L 158 116" stroke="#ff7828" stroke-width="2.6" stroke-dasharray="4 2" marker-end="${a.orange}" />
        <text x="140" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">뒤꿈치·발끝으로 바닥을 부드럽게 스치기!</text>

        <!-- 우측: 히치 -->
        <rect x="278" y="48" width="244" height="142" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="400" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">히치 (Hitch · 무릎 들기)</text>
        ${foot({ x: 374, y: 132, side: "L" })}
        <circle cx="426" cy="110" r="22" fill="#e3f7f2" stroke="#009e7e" stroke-width="2.2" stroke-dasharray="4 3" />
        <text x="426" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">무릎</text>
        <text x="426" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">UP ↑</text>
        <text x="400" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">무릎을 가볍게 들어 중심을 단단히 잡기!</text>
      </svg>
    `;
  }

  // 18. 학교체육진흥회: 플릭(Flick) & 홉(Hop)
  function flickHopSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="플릭과 홉 동작 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#c8520b">뒤로 차올리기(Flick) → 한 발 점프(Hop)</text>

        <!-- 좌측: 플릭 -->
        <rect x="18" y="48" width="244" height="142" rx="14" fill="#fffaf5" stroke="#ffdcc6" />
        <text x="140" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">플릭 (Flick · 뒤로 차올리기)</text>
        ${foot({ x: 112, y: 112, side: "L" })}
        ${foot({ x: 158, y: 112, side: "R", ghost: true })}
        ${foot({ x: 174, y: 150, side: "R", rot: 28, step: "탁!" })}
        <path d="M 158 122 Q 166 138 172 146" fill="none" stroke="#ff7828" stroke-width="2.4" marker-end="${a.orange}" />
        <text x="140" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">발을 뒤로 가볍게 차올려 경쾌한 포인트!</text>

        <!-- 우측: 홉 -->
        <rect x="278" y="48" width="244" height="142" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="400" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">홉 (Hop · 한 발 가볍게 뛰기)</text>
        ${foot({ x: 356, y: 136, side: "L", ghost: true })}
        <path d="M 366 116 Q 400 72 434 116" fill="none" stroke="#009e7e" stroke-width="2.6" stroke-dasharray="4 3" marker-end="${a.mint}" />
        ${foot({ x: 444, y: 136, side: "L", step: "홉!" })}
        <text x="400" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">무릎·발목에 무리 없이 가볍게 톡 점프!</text>
      </svg>
    `;
  }

  // 19. 학교체육진흥회: 90도 방향 전환 & 크루 싱크로 챌린지
  function crewSyncSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 210" role="img" aria-label="90도 방향 전환과 크루 싱크로 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#00745c">90°씩 4방향 전환 · 모둠과 호흡 맞추기</text>

        <!-- 좌측: 90도 4방향 전환 -->
        <rect x="18" y="48" width="244" height="148" rx="14" fill="#f9fcfb" stroke="#dce8e5" />
        <text x="140" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">90° 방향 전환 (4면 완주)</text>
        <circle cx="140" cy="126" r="38" fill="none" stroke="#ff7828" stroke-width="2.2" stroke-dasharray="5 3" />
        <text x="140" y="84" text-anchor="middle" font-size="11" font-weight="800" fill="#1c2b29">12시(앞)</text>
        <text x="200" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#c8520b">3시(90°)</text>
        <text x="140" y="178" text-anchor="middle" font-size="11" font-weight="800" fill="#1c2b29">6시(180°)</text>
        <text x="80" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#00745c">9시(270°)</text>
        ${foot({ x: 130, y: 126, side: "L" })}
        ${foot({ x: 150, y: 126, side: "R" })}

        <!-- 우측: 자주 하는 실수 3가지 체크 -->
        <rect x="278" y="48" width="244" height="148" rx="14" fill="#fffaf5" stroke="#ffdcc6" />
        <text x="400" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">실수 교정 핵심 3포인트!</text>
        <text x="294" y="98" font-size="11" font-weight="800" fill="#1c2b29">① 바인: 보폭 줄이고 '옆-뒤-옆'!</text>
        <text x="294" y="126" font-size="11" font-weight="800" fill="#1c2b29">② 셔플: 뒤꿈치 X → 발끝(토) 시작!</text>
        <text x="294" y="154" font-size="11" font-weight="800" fill="#1c2b29">③ 재즈박스: 크로스-백-사이드 순서!</text>
        <text x="400" y="182" text-anchor="middle" font-size="10.5" fill="#546a67">어깨 힘 빼고 시선은 정면!</text>
      </svg>
    `;
  }

  // 20. 스톰프(Stomp) & 힐 스트럿(Heel Strut)
  function stompStrutSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="스톰프와 힐 스트럿 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#c8520b">힘차게 구르기(Stomp) · 멋지게 전진(Strut)</text>

        <!-- 좌측: 스톰프 -->
        <rect x="18" y="48" width="244" height="142" rx="14" fill="#fffaf5" stroke="#ffdcc6" />
        <text x="140" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">스톰프 (Stomp · 발 구르기)</text>
        ${foot({ x: 108, y: 126, side: "L" })}
        <circle cx="164" cy="126" r="28" fill="none" stroke="#ff7828" stroke-width="2" stroke-dasharray="4 3" opacity="0.65" />
        <circle cx="164" cy="126" r="20" fill="none" stroke="#ff7828" stroke-width="2.2" />
        ${foot({ x: 164, y: 126, side: "R", step: "쿵!" })}
        <text x="140" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">발바닥 전체로 바닥을 힘차게 쿵!</text>

        <!-- 우측: 힐 스트럿 -->
        <rect x="278" y="48" width="244" height="142" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="400" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">힐 스트럿 (Heel Strut · 2박자)</text>
        ${foot({ x: 334, y: 132, side: "L", ghost: true })}
        ${foot({ x: 378, y: 112, side: "R", step: "1", highlight: "heel" })}
        <path d="M 402 112 L 430 112" stroke="#009e7e" stroke-width="2.4" marker-end="${a.mint}" />
        ${foot({ x: 458, y: 112, side: "R", step: "2" })}
        <text x="400" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">1: 뒤꿈치 먼저 톡 → 2: 발바닥 내려놓기</text>
      </svg>
    `;
  }

  // 21. 코스터 스텝 (Coaster Step · 뒤-모으기-앞)
  function coasterStepSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 210" role="img" aria-label="코스터 스텝 3단계 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#00745c">뒤로(1) → 모으고(&amp;) → 앞으로(2)</text>

        <!-- 1: 뒤로 -->
        <rect x="20" y="50" width="150" height="142" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="95" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">1박자: 뒤로</text>
        ${foot({ x: 74, y: 112, side: "L", ghost: true })}
        ${foot({ x: 114, y: 140, side: "R", step: "1" })}
        <path d="M 114 94 L 114 114" stroke="#ff7828" stroke-width="2.4" marker-end="${a.orange}" />
        <text x="95" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">오른발 뒤로 한 걸음</text>

        <!-- &: 모으기 -->
        <rect x="195" y="50" width="150" height="142" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="270" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">&amp;박자: 모으기</text>
        ${foot({ x: 254, y: 136, side: "L", step: "&" })}
        ${foot({ x: 288, y: 136, side: "R", ghost: true })}
        <text x="270" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">왼발을 오른발 옆에!</text>

        <!-- 2: 앞으로 -->
        <rect x="370" y="50" width="150" height="142" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="445" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">2박자: 앞으로</text>
        ${foot({ x: 424, y: 138, side: "L", ghost: true })}
        ${foot({ x: 464, y: 106, side: "R", step: "2" })}
        <path d="M 464 148 L 464 128" stroke="#ff7828" stroke-width="2.4" marker-end="${a.orange}" />
        <text x="445" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">오른발 앞으로 전진!</text>
      </svg>
    `;
  }

  // 22. 맘보 스텝 (Mambo Step · 앞-복귀-모으기)
  function mamboStepSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 210" role="img" aria-label="맘보 스텝 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#c8520b">앞(1) → 제자리(&amp;) → 모으기(2) · 신나는 3박 리듬!</text>

        <rect x="20" y="50" width="150" height="142" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="95" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">1박자: 앞 체중</text>
        ${foot({ x: 74, y: 136, side: "L", ghost: true })}
        ${foot({ x: 114, y: 104, side: "R", step: "1" })}
        <path d="M 114 146 L 114 128" stroke="#ff7828" stroke-width="2.4" marker-end="${a.orange}" />
        <text x="95" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">오른발 앞으로 살짝</text>

        <rect x="195" y="50" width="150" height="142" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="270" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#00745c">&amp;박자: 제자리</text>
        ${foot({ x: 252, y: 132, side: "L", step: "&" })}
        ${foot({ x: 290, y: 106, side: "R", ghost: true })}
        <text x="270" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">왼발에 빠르게 복귀</text>

        <rect x="370" y="50" width="150" height="142" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="445" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#c8520b">2박자: 모으기</text>
        ${foot({ x: 428, y: 132, side: "L", ghost: true })}
        ${foot({ x: 462, y: 132, side: "R", step: "2" })}
        <text x="445" y="178" text-anchor="middle" font-size="10.5" fill="#546a67">오른발 제자리 모으기!</text>
      </svg>
    `;
  }

  // 23. 샤세 (Chassé · 옆으로 연속 미끄러지듯 이동)
  function chasseStepSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="샤세 옆 이동 발자국 도식">
        ${a.defs}
        ${legendSvg()}
        <text x="524" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#00745c">옆으로 미끄러지듯 연속 이동: 옆(1)-모(&amp;)-옆(2) →</text>

        <!-- 시작 -->
        <text x="56" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#546a67">시작</text>
        ${foot({ x: 44, y: 118, side: "L", ghost: true })}
        ${foot({ x: 70, y: 118, side: "R", ghost: true })}

        <!-- 이동 화살표 -->
        <path d="M 88 118 L 154 118" stroke="#ff7828" stroke-width="2.4" stroke-dasharray="4 3" marker-end="${a.orange}" />
        <path d="M 194 118 L 254 118" stroke="#009e7e" stroke-width="2.4" stroke-dasharray="4 3" marker-end="${a.mint}" />
        <path d="M 294 118 L 368 118" stroke="#ff7828" stroke-width="2.4" stroke-dasharray="4 3" marker-end="${a.orange}" />

        ${foot({ x: 174, y: 118, side: "R", step: "1" })}
        <text x="174" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#c8520b">1. 오른발 옆</text>

        ${foot({ x: 274, y: 118, side: "L", step: "&" })}
        <text x="274" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#00745c">&amp;. 왼발 따라붙기</text>

        ${foot({ x: 390, y: 118, side: "R", step: "2" })}
        <text x="390" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#c8520b">2. 오른발 다시 옆</text>

        <text x="478" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#546a67">연속 이동!</text>
      </svg>
    `;
  }

  // 24. 4명 모둠 추천 대형 변화 코스 (일자 -> 2x2 지그재그 -> 대각선 -> 마름모)
  function formation4Svg() {
    const a = makeArrows();
    const dot = (cx, cy, label, isAccent) => `
      <circle cx="${cx}" cy="${cy}" r="10.5" fill="${isAccent ? "#ff7828" : "#00a884"}" stroke="#ffffff" stroke-width="2" />
      <text x="${cx}" y="${cy + 3.8}" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">${label}</text>
    `;
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="4명 모둠 추천 대형 변화 4단계 도식">
        ${a.defs}
        <rect x="16" y="12" width="166" height="24" rx="12" fill="#e6f9f4" />
        <text x="99" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#00745c">▲ 위쪽이 관객 / 거울 방향</text>
        <text x="524" y="28" text-anchor="end" font-size="11.5" font-weight="800" fill="#c8520b">4명 모둠(1·3·4·5모둠) 추천 코스</text>

        <!-- 1. 일자 -->
        <rect x="16" y="48" width="116" height="142" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="74" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">① 일자 (1열)</text>
        ${dot(34, 118, "1", false)}${dot(60, 118, "2", true)}${dot(88, 118, "3", false)}${dot(114, 118, "4", false)}
        <text x="74" y="174" text-anchor="middle" font-size="10" fill="#546a67">시작 인사 · 동작 통일</text>

        <path d="M 134 118 L 144 118" stroke="#009e7e" stroke-width="2" marker-end="${a.mint}" />

        <!-- 2. 2x2 지그재그 -->
        <rect x="148" y="48" width="116" height="142" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="206" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c8520b">② 2×2 지그재그</text>
        ${dot(184, 102, "2", true)}${dot(234, 102, "3", false)}
        ${dot(168, 140, "1", false)}${dot(218, 140, "4", false)}
        <text x="206" y="174" text-anchor="middle" font-size="10" fill="#546a67">앞사람 사이로 얼굴 쏙!</text>

        <path d="M 266 118 L 276 118" stroke="#ff7828" stroke-width="2" marker-end="${a.orange}" />

        <!-- 3. 대각선 -->
        <rect x="280" y="48" width="116" height="142" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="338" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">③ 대각선 (/)</text>
        <line x1="302" y1="150" x2="374" y2="90" stroke="#9adfd0" stroke-width="2" stroke-dasharray="4 3" />
        ${dot(304, 148, "1", false)}${dot(327, 129, "2", true)}${dot(350, 110, "3", false)}${dot(373, 91, "4", false)}
        <text x="338" y="174" text-anchor="middle" font-size="10" fill="#546a67">입체감 · 전원 잘 보임</text>

        <path d="M 398 118 L 408 118" stroke="#009e7e" stroke-width="2" marker-end="${a.mint}" />

        <!-- 4. 마름모 -->
        <rect x="412" y="48" width="112" height="142" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="468" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c8520b">④ 마름모 (◆)</text>
        <polygon points="468,92 502,120 468,148 434,120" fill="none" stroke="#ffc79c" stroke-width="1.8" stroke-dasharray="3 3" />
        ${dot(468, 92, "2", true)}${dot(434, 120, "1", false)}${dot(502, 120, "3", false)}${dot(468, 148, "4", false)}
        <text x="468" y="174" text-anchor="middle" font-size="10" fill="#546a67">하이라이트 · 마무리 포즈</text>
      </svg>
    `;
  }

  // 25. 5명 모둠 추천 대형 변화 코스 (V자 -> 일자 -> 2열 지그재그 -> 십자)
  function formation5Svg() {
    const a = makeArrows();
    const dot = (cx, cy, label, isCenter) => `
      <circle cx="${cx}" cy="${cy}" r="10.5" fill="${isCenter ? "#ff7828" : "#00a884"}" stroke="#ffffff" stroke-width="2" />
      <text x="${cx}" y="${cy + 3.8}" text-anchor="middle" font-size="10" font-weight="800" fill="#ffffff">${label}</text>
    `;
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="5명 모둠 추천 대형 변화 4단계 도식">
        ${a.defs}
        <rect x="16" y="12" width="190" height="24" rx="12" fill="#fff0e4" />
        <text x="111" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#c8520b">★ 주황색 = 센터(기준점) · 위쪽 관객</text>
        <text x="524" y="28" text-anchor="end" font-size="11.5" font-weight="800" fill="#00745c">5명 모둠(2모둠) 추천 코스</text>

        <!-- 1. V자 -->
        <rect x="16" y="48" width="116" height="142" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="74" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c8520b">① V자 (센터 강조)</text>
        <polyline points="34,142 54,118 74,94 94,118 114,142" fill="none" stroke="#ffc79c" stroke-width="1.8" stroke-dasharray="3 3" />
        ${dot(74, 94, "★", true)}${dot(54, 118, "2", false)}${dot(94, 118, "4", false)}${dot(34, 142, "1", false)}${dot(114, 142, "5", false)}
        <text x="74" y="174" text-anchor="middle" font-size="10" fill="#546a67">시선 집중 · 인기 1위!</text>

        <path d="M 134 118 L 144 118" stroke="#ff7828" stroke-width="2" marker-end="${a.orange}" />

        <!-- 2. 일자 -->
        <rect x="148" y="48" width="116" height="142" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="206" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">② 일자 (1열)</text>
        ${dot(162, 118, "1", false)}${dot(184, 118, "2", false)}${dot(206, 118, "★", true)}${dot(228, 118, "4", false)}${dot(250, 118, "5", false)}
        <text x="206" y="174" text-anchor="middle" font-size="10" fill="#546a67">양옆으로 활짝 펼치기</text>

        <path d="M 266 118 L 276 118" stroke="#009e7e" stroke-width="2" marker-end="${a.mint}" />

        <!-- 3. 2열 지그재그 -->
        <rect x="280" y="48" width="116" height="142" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="338" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c8520b">③ 2열 (앞2 · 뒤3)</text>
        ${dot(316, 102, "2", false)}${dot(360, 102, "4", false)}
        ${dot(296, 138, "1", false)}${dot(338, 138, "★", true)}${dot(380, 138, "5", false)}
        <text x="338" y="174" text-anchor="middle" font-size="10" fill="#546a67">무대가 꽉 차 보여요</text>

        <path d="M 398 118 L 408 118" stroke="#ff7828" stroke-width="2" marker-end="${a.orange}" />

        <!-- 4. 십자(+) -->
        <rect x="412" y="48" width="112" height="142" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="468" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">④ 십자 (+)</text>
        <line x1="468" y1="90" x2="468" y2="148" stroke="#9adfd0" stroke-width="1.8" stroke-dasharray="3 3" />
        <line x1="436" y1="119" x2="500" y2="119" stroke="#9adfd0" stroke-width="1.8" stroke-dasharray="3 3" />
        ${dot(468, 119, "★", true)}${dot(468, 90, "2", false)}${dot(436, 119, "1", false)}${dot(500, 119, "4", false)}${dot(468, 148, "5", false)}
        <text x="468" y="174" text-anchor="middle" font-size="10" fill="#546a67">센터 중심 엔딩 포즈</text>
      </svg>
    `;
  }

  // 26. 부딪히지 않는 4가지 대형 이동 기술 (X자 교차 / 시계바늘 회전 / 슬라이딩 / 파도타기 카논)
  function formationMovesSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 210" role="img" aria-label="4가지 대형 이동 기술 도식">
        ${a.defs}
        <text x="20" y="28" font-size="11.5" font-weight="800" fill="#00745c">서로 부딪히지 않고 멋지게 자리를 바꾸는 4가지 기술</text>

        <!-- 1. X자 교차 -->
        <rect x="16" y="44" width="120" height="150" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="76" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">① X자 교차</text>
        <circle cx="48" cy="96" r="9" fill="#00a884" /><text x="48" y="100" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">A</text>
        <circle cx="104" cy="96" r="9" fill="#ff7828" /><text x="104" y="100" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">B</text>
        <path d="M 55 104 L 96 140" stroke="#009e7e" stroke-width="2.2" marker-end="${a.mint}" />
        <path d="M 97 104 L 56 140" stroke="#ff7828" stroke-width="2.2" stroke-dasharray="4 3" marker-end="${a.orange}" />
        <text x="76" y="166" text-anchor="middle" font-size="10" fill="#546a67">대각선으로 엇갈려</text>
        <text x="76" y="180" text-anchor="middle" font-size="10" fill="#546a67">자리 맞교대!</text>

        <!-- 2. 시계바늘 회전 -->
        <rect x="146" y="44" width="120" height="150" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="206" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c8520b">② 시계바늘 회전</text>
        <line x1="170" y1="138" x2="242" y2="138" stroke="#ffd5b8" stroke-width="2" />
        <line x1="170" y1="138" x2="220" y2="90" stroke="#ff7828" stroke-width="2" stroke-dasharray="3 3" />
        <circle cx="170" cy="138" r="9" fill="#ff7828" /><text x="170" y="142" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">축</text>
        <circle cx="204" cy="138" r="7" fill="#00a884" />
        <circle cx="236" cy="138" r="7" fill="#00a884" />
        <path d="M 240 128 A 66 66 0 0 0 225 94" fill="none" stroke="#ff7828" stroke-width="2.2" marker-end="${a.orange}" />
        <text x="206" y="166" text-anchor="middle" font-size="10" fill="#546a67">끝 친구는 제자리 축,</text>
        <text x="206" y="180" text-anchor="middle" font-size="10" fill="#546a67">바깥은 크게 회전!</text>

        <!-- 3. 슬라이딩 -->
        <rect x="276" y="44" width="120" height="150" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="336" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">③ 한 칸 슬라이딩</text>
        <circle cx="298" cy="112" r="8" fill="#00a884" />
        <circle cx="326" cy="112" r="8" fill="#00a884" />
        <circle cx="354" cy="112" r="8" fill="#00a884" />
        <circle cx="380" cy="112" r="8" fill="#ff7828" />
        <path d="M 298 128 L 368 128" stroke="#009e7e" stroke-width="2.2" marker-end="${a.mint}" />
        <path d="M 380 100 C 370 80 308 80 298 98" fill="none" stroke="#ff7828" stroke-width="2" stroke-dasharray="3 3" marker-end="${a.orange}" />
        <text x="336" y="166" text-anchor="middle" font-size="10" fill="#546a67">옆으로 한 칸씩 밀고</text>
        <text x="336" y="180" text-anchor="middle" font-size="10" fill="#546a67">끝 친구는 반대쪽으로!</text>

        <!-- 4. 파도타기(카논) -->
        <rect x="406" y="44" width="118" height="150" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="465" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c8520b">④ 파도타기(카논)</text>
        <rect x="420" y="124" width="18" height="24" rx="6" fill="#00a884" />
        <text x="429" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#00745c">1박</text>
        <rect x="444" y="108" width="18" height="40" rx="6" fill="#00a884" opacity="0.88" />
        <text x="453" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="#00745c">2박</text>
        <rect x="468" y="92" width="18" height="56" rx="6" fill="#ff7828" opacity="0.9" />
        <text x="477" y="86" text-anchor="middle" font-size="9.5" font-weight="800" fill="#c8520b">3박</text>
        <rect x="492" y="78" width="18" height="70" rx="6" fill="#ff7828" />
        <text x="501" y="74" text-anchor="middle" font-size="9.5" font-weight="800" fill="#c8520b">4박</text>
        <text x="465" y="166" text-anchor="middle" font-size="10" fill="#546a67">1박씩 차례대로</text>
        <text x="465" y="180" text-anchor="middle" font-size="10" fill="#546a67">도미노·물결 표현!</text>
      </svg>
    `;
  }

  // 27. 대형 바꿀 때 실수 줄이는 4가지 약속
  function formationRulesSvg() {
    const a = makeArrows();
    return `
      <svg viewBox="0 0 540 205" role="img" aria-label="대형 이동 실수 방지 4가지 약속 도식">
        ${a.defs}
        <text x="20" y="28" font-size="11.5" font-weight="800" fill="#00745c">발표 날 우왕좌왕하지 않는 4가지 대형 이동 약속</text>

        <!-- 약속 1 -->
        <rect x="16" y="44" width="120" height="146" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="76" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">1. 박자 약속</text>
        <rect x="28" y="82" width="96" height="24" rx="8" fill="#ff7828" />
        <text x="76" y="98" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">1~4박: 이동!</text>
        <rect x="28" y="114" width="96" height="24" rx="8" fill="#00a884" />
        <text x="76" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">5~8박: 스텝!</text>
        <text x="76" y="164" text-anchor="middle" font-size="10" fill="#546a67">도착 박자를 미리</text>
        <text x="76" y="178" text-anchor="middle" font-size="10" fill="#546a67">숫자로 약속해요</text>

        <!-- 약속 2 -->
        <rect x="146" y="44" width="120" height="146" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="206" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c8520b">2. 당당히 걷기</text>
        <circle cx="176" cy="110" r="14" fill="#ffe4d1" />
        <text x="176" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="#c8520b">뛰기 X</text>
        <path d="M 194 110 L 214 110" stroke="#ff7828" stroke-width="2.2" marker-end="${a.orange}" />
        <circle cx="236" cy="110" r="16" fill="#00a884" />
        <text x="236" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">걷기 O</text>
        <text x="206" y="164" text-anchor="middle" font-size="10" fill="#546a67">박자에 맞춰 리듬감</text>
        <text x="206" y="178" text-anchor="middle" font-size="10" fill="#546a67">있게 걸어 이동!</text>

        <!-- 약속 3 -->
        <rect x="276" y="44" width="120" height="146" rx="14" fill="#f3fcf9" stroke="#cdebe3" />
        <text x="336" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00745c">3. 바닥 기준점</text>
        <line x1="294" y1="112" x2="378" y2="112" stroke="#00a884" stroke-width="2.2" stroke-dasharray="5 3" />
        <rect x="304" y="102" width="16" height="16" rx="4" fill="#ff7828" />
        <rect x="352" y="102" width="16" height="16" rx="4" fill="#ff7828" />
        <text x="336" y="140" text-anchor="middle" font-size="10" font-weight="800" fill="#c8520b">체육관 선 · 콘 활용</text>
        <text x="336" y="164" text-anchor="middle" font-size="10" fill="#546a67">내 자리 기준선을</text>
        <text x="336" y="178" text-anchor="middle" font-size="10" fill="#546a67">눈으로 기억해요</text>

        <!-- 약속 4 -->
        <rect x="406" y="44" width="118" height="146" rx="14" fill="#fff7f1" stroke="#ffd5b8" />
        <text x="465" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c8520b">4. 거울 겹침 체크</text>
        <rect x="424" y="76" width="82" height="10" rx="4" fill="#b2e6db" />
        <circle cx="445" cy="108" r="8" fill="#00a884" />
        <circle cx="485" cy="108" r="8" fill="#00a884" />
        <circle cx="465" cy="134" r="8" fill="#ff7828" />
        <path d="M 465 124 L 465 92" stroke="#ff7828" stroke-width="2" stroke-dasharray="3 2" marker-end="${a.orange}" />
        <text x="465" y="164" text-anchor="middle" font-size="10" fill="#546a67">건강해짐 거울에서</text>
        <text x="465" y="178" text-anchor="middle" font-size="10" fill="#546a67">모두의 얼굴 확인!</text>
      </svg>
    `;
  }

  window.LINEDANCE_DIAGRAMS = {
    "grapevine": grapevineSvg,
    "heel-toe": heelToeSvg,
    "vstep-pivot": vStepPivotSvg,
    "routine-32": routine32Svg,
    "rhythm-8": rhythm8Svg,
    "step-touch": stepTouchSvg,
    "rock-step": rockStepSvg,
    "jazz-box": jazzBoxSvg,
    "shuffle": shuffleSvg,
    "weave": weaveSvg,
    "touch-tap": touchTapSvg,
    "kick-hook": kickHookSvg,
    "shimmy": shimmySvg,
    "triple-step": tripleStepSvg,
    "cowboy-charleston": cowboyCharlestonSvg,
    "continental-polka": continentalPolkaSvg,
    "scuff-hitch": scuffHitchSvg,
    "flick-hop": flickHopSvg,
    "crew-sync": crewSyncSvg,
    "stomp-strut": stompStrutSvg,
    "coaster-step": coasterStepSvg,
    "mambo-step": mamboStepSvg,
    "chasse-step": chasseStepSvg,
    "formation-4": formation4Svg,
    "formation-5": formation5Svg,
    "formation-moves": formationMovesSvg,
    "formation-rules": formationRulesSvg
  };
})();
