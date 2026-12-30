const lessons = [
  {
  title:"什麼是直角三角形？",
  body:`
  <p class="lead">三角形有三個角。觀察這三個角的大小，我們可以把三角形分成不同類型。今天先認識三種：銳角三角形、直角三角形和鈍角三角形。</p>
  <p class="section-intro">請依序觀察下方三個圖形。每個三角形會先描出外框，再標示其中一個代表性的角度。注意：三角形的分類，看的就是「角」的大小，不是看它擺放的方向。</p>
  <div class="triangle-row">
    <div class="triangle-card">
    <div class="step">01 / ACUTE</div><h3>銳角三角形</h3>
    <svg viewBox="0 0 260 190" role="img" aria-label="三個角都小於九十度的銳角三角形">
      <path class="triangle-outline" d="M38 150 L112 32 L224 150 Z"/>
      <g class="angle-annotation" data-points="38,150;112,32;224,150" data-index="1"></g>
    </svg>
    <p>三個角都小於 90°。圖中的三個角都沒有形成直角。</p>
    </div>
    <div class="triangle-card">
    <div class="step">02 / RIGHT</div><h3>直角三角形</h3>
    <svg viewBox="0 0 260 190" role="img" aria-label="其中一個角為九十度的直角三角形">
      <path class="triangle-outline" d="M42 150 L42 35 L218 150 Z"/>
      <path d="M42 128 L64 128 L64 150" fill="none" stroke="#ffc96b" stroke-width="3.5"/>
      <text class="angle-label" x="72" y="122" style="animation-delay:1.2s">90°</text>
    </svg>
    <p>其中一個角剛好是 90°，看起來像英文字母 L 的轉角。</p>
    </div>
    <div class="triangle-card">
    <div class="step">03 / OBTUSE</div><h3>鈍角三角形</h3>
    <svg viewBox="0 0 260 190" role="img" aria-label="其中一個角大於九十度的鈍角三角形">
      <path class="triangle-outline" d="M28 148 L102 88 L226 148 Z"/>
      <g class="angle-annotation" data-points="28,148;102,88;226,148" data-index="1"></g>
    </svg>
    <p>其中一個角大於 90°，張開的程度比直角更大。</p>
    </div>
  </div>
  <div class="concept-panel">
    <h3>怎麼分辨這三種三角形？</h3>
    <div class="card-explain">
    <div class="explain-item"><strong style="color:var(--cyan)">銳角：小於 90°</strong><p>三個角全部都是銳角。只要其中一個角超過 90°，就不屬於銳角三角形。</p></div>
    <div class="explain-item"><strong style="color:var(--gold)">直角：剛好 90°</strong><p>三個角之中，有且只有一個角是直角。這正是畢氏定理要研究的三角形。</p></div>
    <div class="explain-item"><strong style="color:var(--pink)">鈍角：大於 90°</strong><p>其中一個角大於 90°，另外兩個角一定是銳角。</p></div>
    <div class="explain-item"><strong style="color:#d7c2ff">共同特徵</strong><p>不論是哪一種類型，三角形的三個內角加起來都會是 180°。</p></div>
    </div>
  </div>
  <div class="definition"><strong>本單元最重要的觀念：</strong>畢氏定理只適用於直角三角形。看到三角形時，第一件事不是急著計算，而是先確認它有沒有 90° 的角。</div>
  <div class="concept-panel">
    <h3>為什麼我們要先認識直角？</h3>
    <p>因為畢氏定理描述的是直角三角形三條邊之間的關係。如果一個三角形沒有直角，就不能直接套用畢氏定理。像是書本的角、桌面的角、牆壁與地板交會的角，都是生活中常見的直角例子。</p>
    <p>接下來，我們會把焦點放在直角三角形，認識它的三條邊各自扮演什麼角色。</p>
  </div>`
  },
  {
  title:"認識三角形的三條邊",
  body:`
  <p class="lead">直角三角形有三條邊，但它們並不是同一種角色。先找到直角，再依照邊和直角的相對位置，就能分辨「兩股」與「斜邊」。</p>
  <p class="section-intro">下面的圖會依序亮起三條邊：第一條股、第二條股，最後是斜邊。請留意每次亮起的位置，以及它和直角的關係。</p>
  <div class="diagram-shell">
    <div class="diagram-title"><h3>看動畫認識三條邊</h3><span>顏色會依序提示不同的邊</span></div>
    <svg class="side-diagram" viewBox="0 0 720 430" role="img" aria-label="直角三角形的兩股和斜邊示意圖">
    <path d="M190 330 L190 75 L565 330 Z" fill="rgba(108,168,255,.08)" stroke="rgba(180,205,240,.3)" stroke-width="2"/>
    <path class="side side-a" d="M190 330 L190 75"/>
    <path class="side side-b" d="M190 330 L565 330"/>
    <path class="side side-c" d="M190 75 L565 330"/>
    <path class="right-mark" d="M190 300 L220 300 L220 330"/>
    <circle class="vertex" cx="190" cy="75" r="6"/><circle class="vertex" cx="190" cy="330" r="6"/><circle class="vertex" cx="565" cy="330" r="6"/>
    <text x="165" y="58" fill="#dceaff" font-size="18" font-weight="800">A</text>
    <text x="164" y="360" fill="#dceaff" font-size="18" font-weight="800">B</text>
    <text x="578" y="352" fill="#dceaff" font-size="18" font-weight="800">C</text>
    <text class="svg-label label-a" x="92" y="205">第一股</text>
    <path d="M155 205 L183 205" stroke="#55d6e8" stroke-width="2" fill="none"/>
    <text class="svg-label label-b" x="350" y="370" text-anchor="middle">第二股</text>
    <path d="M350 350 L350 336" stroke="#6ca8ff" stroke-width="2" fill="none"/>
    <text class="svg-label label-c" x="405" y="145" text-anchor="middle">斜邊</text>
    <path d="M405 158 L390 190" stroke="#ffc96b" stroke-width="2" fill="none"/>
    <text x="232" y="294" fill="#ffc96b" font-size="16" font-weight="800">90°</text>
    </svg>
    <p class="diagram-caption">圖中 B 點是直角。兩條形成直角的邊是兩股；正對著 B 點、沒有碰到直角的那條邊是斜邊。</p>
    <div class="stage-grid">
    <div class="stage"><strong>① 第一股｜青色</strong><p>先亮起的是從直角往上延伸的邊。它是形成直角的其中一邊。</p></div>
    <div class="stage"><strong>② 第二股｜藍色</strong><p>接著亮起的是從直角往右延伸的邊。它和第一股互相垂直。</p></div>
    <div class="stage"><strong>③ 斜邊｜金色</strong><p>最後亮起的是連接另外兩個頂點的邊。它位在直角的正對面。</p></div>
    </div>
  </div>
  <div class="concept-panel">
    <h3>一、什麼是「兩股」？</h3>
    <p>兩股就是<strong style="color:var(--cyan)">交會形成 90° 直角的兩條邊</strong>。在圖中，第一股從 B 點往 A 點延伸，第二股從 B 點往 C 點延伸。它們的共同特徵是：兩條邊都會碰到直角的頂點 B，而且彼此垂直。</p>
    <p>因此，兩股不一定要一條直立、一條水平。三角形旋轉或改變方向後，兩股的位置看起來可能不同，但只要它們形成直角，就仍然是兩股。</p>
  </div>
  <div class="concept-panel">
    <h3>二、什麼是「斜邊」？</h3>
    <p>斜邊是<strong style="color:var(--gold)">直角正對面的那一條邊</strong>。它不會碰到直角的頂點，而是把另外兩個頂點連接起來。在圖中，斜邊連接 A 點和 C 點。</p>
    <p>「斜邊」這個名稱容易讓人以為它一定要畫成斜斜的線，但真正的判斷方式不是看圖形的方向，而是看它是不是位於直角的對面。即使把整個三角形轉個方向，斜邊仍然是同一個角色。</p>
  </div>
  <div class="definition"><strong>請記住這個判斷順序：</strong>先找到 90° 的直角；碰到直角、共同形成 90° 的兩條邊是兩股；沒有碰到直角、位於直角對面的邊就是斜邊。</div>
  <div class="concept-panel">
    <h3>三、為什麼這個分類很重要？</h3>
    <p>之後學習畢氏定理時，我們會把兩股的長度分別記作 <strong style="color:var(--cyan)">a</strong> 和 <strong style="color:var(--blue)">b</strong>，把斜邊的長度記作 <strong style="color:var(--gold)">c</strong>。斜邊的位置是固定的：它永遠在直角的對面。</p>
    <p>所以，不要只憑圖形上哪條線看起來比較斜來判斷。先找直角，才不會把兩股和斜邊弄混。</p>
  </div>`
  }
  ,
  {
  title:"為什麼斜邊最長？",
  body:`
  <p class="lead">在直角三角形中，斜邊不只是名稱特別，它還有一個重要特徵：斜邊一定是三條邊裡面最長的一條。讓我們用旋轉比較和角邊關係，看看原因。</p>
  <p class="section-intro">先把斜邊想像成一根長度固定的尺。當它旋轉到和其中一股排在同一直線上，就能直接比較兩者的長短。</p>
  <div class="concept-panel">
    <h3>一、把斜邊旋轉過來，比一比長度</h3>
    <p>以下用兩股長度分別為 3 和 4、斜邊長度為 5 的直角三角形示範。金色線段代表斜邊，動畫會讓它轉向，和藍色的股排在一起；超出股的部分，就是斜邊比較長的證據。</p>
    <div class="compare-grid">
    <div class="compare-card">
      <h3>比較斜邊與較短的股</h3>
      <svg viewBox="0 0 340 300" role="img" aria-label="斜邊旋轉後與長度較短的直角邊比較">
      <path d="M100 180 L100 80 L240 180 Z" fill="rgba(108,168,255,.07)" stroke="rgba(180,205,240,.3)" stroke-width="2"/>
      <path class="compare-leg" d="M100 180 L100 80"/>
      <text class="compare-tag" x="48" y="125" fill="#6ca8ff">股 = 3</text>
      <g class="compare-rotor">
        <path class="compare-hyp" d="M100 80 L240 180"/>
        <circle cx="240" cy="180" r="5" fill="#ffc96b"/>
      </g>
      <path class="compare-guide" d="M100 80 L100 260"/>
      <path class="compare-overhang" d="M100 180 L100 252"/>
      <text class="compare-tag" x="112" y="278" fill="#ff8ca8">多出的長度</text>
      <text class="compare-tag" x="188" y="208" fill="#ffc96b">斜邊 = 5</text>
      </svg>
      <p>斜邊轉到直立方向後，超過了長度為 3 的股。</p>
    </div>
    <div class="compare-card">
      <h3>比較斜邊與較長的股</h3>
      <svg viewBox="0 0 340 235" role="img" aria-label="斜邊旋轉後與長度較長的直角邊比較">
      <path d="M100 180 L100 80 L240 180 Z" fill="rgba(108,168,255,.07)" stroke="rgba(180,205,240,.3)" stroke-width="2"/>
      <path class="compare-leg" d="M100 180 L240 180"/>
      <text class="compare-tag" x="160" y="207" fill="#6ca8ff">股 = 4</text>
      <g class="compare-rotor horizontal">
        <path class="compare-hyp" d="M240 180 L100 80"/>
        <circle cx="100" cy="80" r="5" fill="#ffc96b"/>
      </g>
      <path class="compare-guide" d="M240 180 L68 180"/>
      <path class="compare-overhang" d="M100 180 L68 180"/>
      <text class="compare-tag" x="45" y="157" fill="#ff8ca8">多出的長度</text>
      <text class="compare-tag" x="115" y="22" fill="#ffc96b">斜邊 = 5</text>
      </svg>
      <p>斜邊轉到水平方向後，也超過了長度為 4 的股。</p>
    </div>
    </div>
    <p class="diagram-caption">旋轉只改變線段的方向，不會改變線段本身的長度。兩次比較都能看到斜邊比股更長。</p>
  </div>
  <div class="definition"><strong>小結：</strong>直角三角形的斜邊位在直角的對面，而且長度一定大於另外兩條股。記住：斜邊永遠是最長邊。</div>
  <div class="concept-panel">
    <h3>二、大角對大邊，小角對小邊</h3>
    <p>還有一個能幫助我們理解的三角形特性：在同一個三角形中，角度越大，它所對的邊就越長；角度越小，它所對的邊就越短。</p>
    <svg class="angle-side-svg" viewBox="0 0 520 300" role="img" aria-label="由三條邊依序畫箭頭指向各自所對的角，說明大角對大邊、小角對小邊">
    <defs>
    </defs>
    <path d="M115 220 L115 70 L315 220 Z" fill="rgba(108,168,255,.08)" stroke="rgba(190,213,245,.3)" stroke-width="2"/>
    <path class="pair-pulse" d="M115 70 L315 220" stroke="#ffc96b" stroke-width="8" stroke-linecap="round" style="color:#ffc96b"/>
    <path class="pair-pulse delay-1" d="M115 220 L315 220" stroke="#6ca8ff" stroke-width="8" stroke-linecap="round" style="color:#6ca8ff"/>
    <path class="pair-pulse delay-2" d="M115 70 L115 220" stroke="#55d6e8" stroke-width="8" stroke-linecap="round" style="color:#55d6e8"/>
    <path d="M115 192 L143 192 L143 220" fill="none" stroke="#fff" stroke-width="2.5"/>
    <text x="94" y="58" fill="#dceaff" font-size="16" font-weight="900">B</text>
    <text x="92" y="242" fill="#dceaff" font-size="16" font-weight="900">A</text>
    <text x="326" y="240" fill="#dceaff" font-size="16" font-weight="900">C</text>
    <text x="75" y="270" fill="#ffc96b" font-size="19" font-weight="900">∠A</text>
    <text x="92" y="38" fill="#6ca8ff" font-size="19" font-weight="900">∠B</text>
    <text x="333" y="270" fill="#55d6e8" font-size="19" font-weight="900">∠C</text>
    <!-- Each arrow starts at the midpoint of the opposite side and ends just before its angle. -->
    <polygon class="edge-angle-arrow arrow-a" points="216.50,147.00 147.70,198.60 151.00,203.00 134.20,205.60 141.40,190.20 144.70,194.60 213.50,143.00" fill="#ffc96b" style="transform-origin:215px 145px"/>
    <polygon class="edge-angle-arrow arrow-b" points="212.92,221.39 134.54,103.87 129.97,106.92 128.30,90.00 143.28,98.04 138.70,101.09 217.08,218.61" fill="#6ca8ff" style="transform-origin:215px 220px"/>
    <polygon class="edge-angle-arrow arrow-c" points="115.88,142.66 279.33,203.99 281.27,198.84 292.50,211.60 275.65,213.82 277.58,208.67 114.12,147.34" fill="#55d6e8" style="transform-origin:115px 145px"/>
    </svg>
    <div class="angle-side-copy">
    <div><strong style="color:var(--gold)">∠A 所對的邊</strong><p>最長邊；箭頭由對邊指向 ∠A。</p></div>
    <div><strong style="color:var(--blue)">∠B 所對的邊</strong><p>長度居中；箭頭由對邊指向 ∠B。</p></div>
    <div><strong style="color:var(--cyan)">∠C 所對的邊</strong><p>最短邊；箭頭由對邊指向 ∠C。</p></div>
    </div>
  </div>
  <div class="concept-panel">
    <h3>大角對大邊：角與對邊的大小關係</h3>
    <p>在同一個三角形裡，<strong style="color:var(--gold)">較大的角所對的邊比較長</strong>；<strong style="color:var(--cyan)">較小的角所對的邊比較短</strong>。反過來看，較長的邊所對的角也比較大。</p>
    <p>直角是直角三角形裡最大的角（另外兩角都是銳角），所以直角對面的邊必定是最長的邊。這也再次說明了為什麼斜邊一定比兩股長。</p>
    <div class="hinge-demo">
    <h3 style="margin:0 0 5px;color:#eff8ff;font-size:1rem">樞紐定理：固定兩邊，比較夾角</h3>
    <p style="margin:0 0 6px;font-size:.9rem">再看兩個三角形：兩條固定邊都一樣長，夾角較大的那個三角形，對面的第三邊就比較長。</p>
    <svg viewBox="0 0 600 250" role="img" aria-label="兩個三角形的兩邊固定且等長，夾角由45度增加到90度時，對面的第三邊變長">
      <path d="M105 195 L105 75 L189.853 110.147 Z" fill="rgba(85,214,232,.07)" stroke="rgba(180,205,240,.3)" stroke-width="2"/>
      <path class="hinge-side" d="M105 195 L105 75 M105 195 L189.853 110.147"/>
      <path class="hinge-opposite" d="M105 75 L189.853 110.147" style="color:#ffc96b"/>
      <path d="M105 165 A30 30 0 0 1 126.2 173.8" fill="none" stroke="#ffc96b" stroke-width="3" stroke-linecap="round"/>
      <text class="hinge-label" x="143" y="166" fill="#ffc96b">45°</text>
      <path d="M385 195 L385 75 L505 195 Z" fill="rgba(255,140,168,.06)" stroke="rgba(180,205,240,.3)" stroke-width="2"/>
      <path class="hinge-side" d="M385 195 L385 75 M385 195 L505 195"/>
      <path class="hinge-opposite large" d="M385 75 L505 195" style="color:#ff8ca8"/>
      <path d="M385 170 L410 170 L410 195" fill="none" stroke="#fff" stroke-width="2.5" opacity=".9"/>
      <text class="hinge-label" x="150" y="218" fill="#ffc96b" text-anchor="middle">夾角 45°｜對邊較短</text>
      <text class="hinge-label" x="445" y="218" fill="#ff8ca8" text-anchor="middle">夾角 90°｜對邊較長</text>
      <text class="hinge-label" x="105" y="57" fill="#55d6e8" text-anchor="middle">固定邊</text>
      <text class="hinge-label" x="385" y="57" fill="#55d6e8" text-anchor="middle">固定邊</text>
    </svg>
    </div>
    <p>這就是樞紐定理的比較方式：當兩個三角形有兩組對應邊分別相等時，夾角越大，所對的第三邊越長；反過來，第三邊越長，夾角也越大。</p>
  </div>
  <div class="definition"><strong>請記住：</strong>大角對大邊，小角對小邊；直角是直角三角形中最大的角，因此它對面的斜邊最長。</div>`
  },
  {
  title:"畢氏定理在說什麼？",
  body:`
  <p class="lead">我們已經知道直角三角形有兩股和斜邊，也知道斜邊是最長的一邊。現在要來看看：這三條邊的長度之間，究竟藏著什麼規律？</p>
  <p class="section-intro">想像在三角形的每一條邊外側，各蓋上一個正方形。正方形的面積，就是邊長乘以自己。接著，看看兩個小正方形的「水」能不能剛好裝滿斜邊上的大正方形。</p>
  <div class="formula-banner"><div class="formula">a² + b² = c²</div><p>兩股的平方和，等於斜邊的平方。</p></div>
  <div class="pythagoras-visual">
    <div class="diagram-title"><h3>面積流水實驗</h3><span>3² + 4² = 5²</span></div>
    <svg viewBox="0 0 700 720" role="img" aria-label="兩個位於上方的小正方形液面逐漸下降，水流入下方斜邊正方形，液面逐漸上升並剛好裝滿">
    <defs>
      <clipPath id="smallSquareAClip"><polygon points="192,374 300,230 156,122 48,266"/></clipPath>
      <clipPath id="smallSquareBClip"><polygon points="300,230 492,374 636,182 444,38"/></clipPath>
      <clipPath id="targetSquareClip"><polygon points="192,374 492,374 492,674 192,674"/></clipPath>
    </defs>
    <!-- The two leg-squares are above the triangle; the hypotenuse-square is below it. -->
    <polygon class="square-outline square-small-a" points="192,374 300,230 156,122 48,266"/>
    <polygon class="square-outline square-small-b" points="300,230 492,374 636,182 444,38"/>
    <polygon class="square-outline square-large" points="192,374 492,374 492,674 192,674"/>
    <!-- Each source starts full and drains vertically, clipped to its tilted square. -->
    <g clip-path="url(#smallSquareAClip)">
      <rect class="source-water source-a" x="48" y="122" width="252" height="252"/>
    </g>
    <g clip-path="url(#smallSquareBClip)">
      <rect class="source-water source-b" x="300" y="38" width="336" height="336"/>
    </g>
    <!-- The receiving square fills upward from its bottom edge. -->
    <g clip-path="url(#targetSquareClip)">
      <rect class="target-water" x="192" y="374" width="300" height="300"/>
    </g>
    <!-- Triangle is drawn over the shared borders so all three sides remain clear. -->
    <path d="M192 374 L300 230 L492 374 Z" fill="rgba(8,18,34,.94)" stroke="#edf4ff" stroke-width="4"/>
    <!-- Right-angle marker: each short side is parallel to one of the triangle's legs. -->
    <path d="M280.8 255.6 L306.4 274.8 L325.6 249.2" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round" opacity=".95"/>
    <text x="230" y="310" fill="#55d6e8" font-size="18" font-weight="900">3</text>
    <text x="400" y="310" fill="#6ca8ff" font-size="18" font-weight="900">4</text>
    <text x="345" y="394" fill="#ffc96b" font-size="18" font-weight="900">5</text>
    <text class="square-label" x="110" y="205" fill="#55d6e8" text-anchor="middle">小正方形</text>
    <text class="square-area" x="110" y="232" fill="#eaffff" text-anchor="middle">3² = 9</text>
    <text class="square-label" x="530" y="110" fill="#6ca8ff" text-anchor="middle">小正方形</text>
    <text class="square-area" x="530" y="137" fill="#eaf1ff" text-anchor="middle">4² = 16</text>
    <text class="square-label" x="342" y="625" fill="#ffc96b" text-anchor="middle">斜邊上的大正方形</text>
    <text class="square-area" x="342" y="650" fill="#ffe8b6" text-anchor="middle">5² = 25</text>
    </svg>
    <p class="pour-note">上方兩個小正方形的液面會同步下降，水沿著兩側流入下方的大正方形；當小正方形的水完全流完時，大正方形的液面剛好升到頂端。</p>
  </div>
  <div class="concept-panel">
    <h3>一、為什麼要在三條邊上畫正方形？</h3>
    <p>因為正方形的面積等於「邊長 × 邊長」。如果兩股長度是 <strong style="color:var(--cyan)">a</strong> 和 <strong style="color:var(--blue)">b</strong>，它們外側正方形的面積就是 a² 和 b²；斜邊長度是 <strong style="color:var(--gold)">c</strong>，斜邊外側正方形的面積就是 c²。</p>
    <p>動畫用 3、4、5 當作例子：兩個小正方形的面積分別是 9 和 16，合起來是 25，正好等於大正方形的面積。</p>
  </div>
  <div class="concept-panel">
    <h3>二、畢氏定理的意思</h3>
    <p>對任何直角三角形來說，兩股長度的平方加起來，會等於斜邊長度的平方。這就是<strong style="color:var(--gold)">畢氏定理</strong>。</p>
    <p>公式中的 a、b 代表兩股，c 代表斜邊。因為斜邊是直角的對邊，所以 c 一定是三條邊中最長的那一條。使用公式前，務必先確認題目給的是直角三角形。</p>
  </div>
  <div class="definition"><strong>本段最重要的公式：</strong>a² + b² = c²。兩股平方後相加，結果就是斜邊的平方；這個關係只適用於直角三角形。</div>`
  }
  ,
  {title:"特殊直角三角形",body:`<p class="lead">有些直角三角形的邊長具有特別好記的比例。依序觀察三條邊，並用畢氏定理驗證它們的關係。</p><p class="section-intro">青色與藍色代表兩股，金色代表斜邊。前六個例子是整數邊長的直角三角形，最後兩個則是常見的特殊角度直角三角形。</p><div class="special-card"><div class="diagram-title"><h3>3-4-5 三角形</h3></div><svg viewBox="0 0 420 270" role="img" aria-label="3-4-5 三角形"><path d="M90.0 225 L90.0 45.0 L330.0 225 Z" fill="rgba(108,168,255,.08)" stroke="rgba(190,213,245,.22)" stroke-width="2"/><path class="special-edge first" pathLength="1" d="M90.0 225 L90.0 45.0" stroke="#55d6e8"/><path class="special-edge second" pathLength="1" d="M90.0 225 L330.0 225" stroke="#6ca8ff"/><path class="special-edge third" pathLength="1" d="M90.0 45.0 L330.0 225" stroke="#ffc96b"/><path d="M90.0 210 H105.0 V225" fill="none" stroke="white" stroke-width="2"/><text class="special-label" x="67.0" y="140.0" fill="#55d6e8">3</text><text class="special-label" x="210.0" y="250" fill="#6ca8ff">4</text><text class="special-label" x="222.0" y="120.0" fill="#ffc96b">5</text></svg><p class="special-formula">3² + 4² = 5²</p></div><div class="special-card"><div class="diagram-title"><h3>5-12-13 三角形</h3></div><svg viewBox="0 0 420 270" role="img" aria-label="5-12-13 三角形"><path d="M70.0 225 L70.0 108.33333333333334 L350.0 225 Z" fill="rgba(108,168,255,.08)" stroke="rgba(190,213,245,.22)" stroke-width="2"/><path class="special-edge first" pathLength="1" d="M70.0 225 L70.0 108.33333333333334" stroke="#55d6e8"/><path class="special-edge second" pathLength="1" d="M70.0 225 L350.0 225" stroke="#6ca8ff"/><path class="special-edge third" pathLength="1" d="M70.0 108.33333333333334 L350.0 225" stroke="#ffc96b"/><path d="M70.0 210 H85.0 V225" fill="none" stroke="white" stroke-width="2"/><text class="special-label" x="47.0" y="171.66666666666669" fill="#55d6e8">5</text><text class="special-label" x="210.0" y="250" fill="#6ca8ff">12</text><text class="special-label" x="222.0" y="151.66666666666669" fill="#ffc96b">13</text></svg><p class="special-formula">5² + 12² = 13²</p></div><div class="special-card"><div class="diagram-title"><h3>7-24-25 三角形</h3></div><svg viewBox="0 0 420 270" role="img" aria-label="7-24-25 三角形"><path d="M70.0 225 L70.0 143.33333333333334 L350.0 225 Z" fill="rgba(108,168,255,.08)" stroke="rgba(190,213,245,.22)" stroke-width="2"/><path class="special-edge first" pathLength="1" d="M70.0 225 L70.0 143.33333333333334" stroke="#55d6e8"/><path class="special-edge second" pathLength="1" d="M70.0 225 L350.0 225" stroke="#6ca8ff"/><path class="special-edge third" pathLength="1" d="M70.0 143.33333333333334 L350.0 225" stroke="#ffc96b"/><path d="M70.0 210 H85.0 V225" fill="none" stroke="white" stroke-width="2"/><text class="special-label" x="47.0" y="189.16666666666669" fill="#55d6e8">7</text><text class="special-label" x="210.0" y="250" fill="#6ca8ff">24</text><text class="special-label" x="222.0" y="169.16666666666669" fill="#ffc96b">25</text></svg><p class="special-formula">7² + 24² = 25²</p></div><div class="special-card"><div class="diagram-title"><h3>8-15-17 三角形</h3></div><svg viewBox="0 0 420 270" role="img" aria-label="8-15-17 三角形"><path d="M70.0 225 L70.0 75.66666666666666 L350.0 225 Z" fill="rgba(108,168,255,.08)" stroke="rgba(190,213,245,.22)" stroke-width="2"/><path class="special-edge first" pathLength="1" d="M70.0 225 L70.0 75.66666666666666" stroke="#55d6e8"/><path class="special-edge second" pathLength="1" d="M70.0 225 L350.0 225" stroke="#6ca8ff"/><path class="special-edge third" pathLength="1" d="M70.0 75.66666666666666 L350.0 225" stroke="#ffc96b"/><path d="M70.0 210 H85.0 V225" fill="none" stroke="white" stroke-width="2"/><text class="special-label" x="47.0" y="155.33333333333331" fill="#55d6e8">8</text><text class="special-label" x="210.0" y="250" fill="#6ca8ff">15</text><text class="special-label" x="222.0" y="135.33333333333331" fill="#ffc96b">17</text></svg><p class="special-formula">8² + 15² = 17²</p></div><div class="special-card"><div class="diagram-title"><h3>9-40-41 三角形</h3></div><svg viewBox="0 0 420 270" role="img" aria-label="9-40-41 三角形"><path d="M70.0 225 L70.0 162.0 L350.0 225 Z" fill="rgba(108,168,255,.08)" stroke="rgba(190,213,245,.22)" stroke-width="2"/><path class="special-edge first" pathLength="1" d="M70.0 225 L70.0 162.0" stroke="#55d6e8"/><path class="special-edge second" pathLength="1" d="M70.0 225 L350.0 225" stroke="#6ca8ff"/><path class="special-edge third" pathLength="1" d="M70.0 162.0 L350.0 225" stroke="#ffc96b"/><path d="M70.0 210 H85.0 V225" fill="none" stroke="white" stroke-width="2"/><text class="special-label" x="47.0" y="198.5" fill="#55d6e8">9</text><text class="special-label" x="210.0" y="250" fill="#6ca8ff">40</text><text class="special-label" x="222.0" y="178.5" fill="#ffc96b">41</text></svg><p class="special-formula">9² + 40² = 41²</p></div><div class="special-card"><div class="diagram-title"><h3>20-21-29 三角形</h3></div><svg viewBox="0 0 420 270" role="img" aria-label="20-21-29 三角形"><path d="M115.5 225 L115.5 45.0 L304.5 225 Z" fill="rgba(108,168,255,.08)" stroke="rgba(190,213,245,.22)" stroke-width="2"/><path class="special-edge first" pathLength="1" d="M115.5 225 L115.5 45.0" stroke="#55d6e8"/><path class="special-edge second" pathLength="1" d="M115.5 225 L304.5 225" stroke="#6ca8ff"/><path class="special-edge third" pathLength="1" d="M115.5 45.0 L304.5 225" stroke="#ffc96b"/><path d="M115.5 210 H130.5 V225" fill="none" stroke="white" stroke-width="2"/><text class="special-label" x="92.5" y="140.0" fill="#55d6e8">20</text><text class="special-label" x="210.0" y="250" fill="#6ca8ff">21</text><text class="special-label" x="222.0" y="120.0" fill="#ffc96b">29</text></svg><p class="special-formula">20² + 21² = 29²</p></div><div class="special-card"><div class="diagram-title"><h3>1-√3-2 三角形</h3></div><svg viewBox="0 0 420 270" role="img" aria-label="1-√3-2 三角形"><path d="M70.0 225 L70.0 63.341924626904785 L350.0 225 Z" fill="rgba(108,168,255,.08)" stroke="rgba(190,213,245,.22)" stroke-width="2"/><path class="special-edge first" pathLength="1" d="M70.0 225 L70.0 63.341924626904785" stroke="#55d6e8"/><path class="special-edge second" pathLength="1" d="M70.0 225 L350.0 225" stroke="#6ca8ff"/><path class="special-edge third" pathLength="1" d="M70.0 63.341924626904785 L350.0 225" stroke="#ffc96b"/><path d="M70.0 210 H85.0 V225" fill="none" stroke="white" stroke-width="2"/><text class="special-label" x="47.0" y="149.17096231345238" fill="#55d6e8">1</text><text class="special-label" x="210.0" y="250" fill="#6ca8ff">√3</text><text class="special-label" x="222.0" y="129.17096231345238" fill="#ffc96b">2</text><text class="special-angle" x="95.45584412271572" y="204.54415587728428">90°</text><path d="M89.91858428704208 74.84192462690478 A23 23 0 0 1 70.0 86.34192462690478" fill="none" stroke="#edf4ff" stroke-width="1.5"/><text class="special-angle" x="88.0" y="99.51883916314458">60°</text><path d="M327.0 225.0 A23 23 0 0 1 330.0814157129579 213.5" fill="none" stroke="#edf4ff" stroke-width="1.5"/><text class="special-angle" x="287.21482129121057" y="213.17676206833616">30°</text></svg><p class="special-formula">1² + (√3)² = 2²</p></div><div class="special-card"><div class="diagram-title"><h3>1-1-√2 三角形</h3></div><svg viewBox="0 0 420 270" role="img" aria-label="1-1-√2 三角形"><path d="M120.0 225 L120.0 45.0 L300.0 225 Z" fill="rgba(108,168,255,.08)" stroke="rgba(190,213,245,.22)" stroke-width="2"/><path class="special-edge first" pathLength="1" d="M120.0 225 L120.0 45.0" stroke="#55d6e8"/><path class="special-edge second" pathLength="1" d="M120.0 225 L300.0 225" stroke="#6ca8ff"/><path class="special-edge third" pathLength="1" d="M120.0 45.0 L300.0 225" stroke="#ffc96b"/><path d="M120.0 210 H135.0 V225" fill="none" stroke="white" stroke-width="2"/><text class="special-label" x="97.0" y="140.0" fill="#55d6e8">1</text><text class="special-label" x="210.0" y="250" fill="#6ca8ff">1</text><text class="special-label" x="222.0" y="120.0" fill="#ffc96b">√2</text><text class="special-angle" x="145.45584412271572" y="204.54415587728428">90°</text><path d="M136.26345596729058 61.2634559672906 A23 23 0 0 1 120.0 68.0" fill="none" stroke="#edf4ff" stroke-width="1.5"/><text class="special-angle" x="133.77660356514323" y="83.25966317040633">45°</text><path d="M277.0 225.0 A23 23 0 0 1 283.7365440327094 208.73654403270942" fill="none" stroke="#edf4ff" stroke-width="1.5"/><text class="special-angle" x="266.7403368295937" y="216.22339643485677">45°</text></svg><p class="special-formula">1² + 1² = (√2)²</p></div><div class="definition"><strong>小結：</strong>這些三角形的兩股平方和都等於斜邊平方。相似的直角三角形也會保有相同的邊長比例。</div>`},
  {title:"畢氏定理的證明",body:`
  <p class="lead">畢氏定理不只是某幾組數字的巧合。只要把四個完全相同的直角三角形放進大正方形，就能透過面積證明兩股的平方和一定等於斜邊的平方。</p>
  <div class="diagram-shell">
  <div class="diagram-title"><h3>四個全等三角形的面積重排</h3><span>動畫約 25 秒</span></div>
  <div class="proof-pair"><div class="proof-panel"><h4>原始排列</h4><svg viewBox="0 0 320 334" role="img" aria-label="四個全等直角三角形排列在邊長 a 加 b 的正方形中"><rect class="proof-frame" x="20" y="20" width="280" height="280"/><g><polygon class="proof-c" points="180,20 300,180 140,300 20,140"/><text class="proof-label" x="160" y="158" fill="#ffc96b">c²</text><text class="proof-small" x="160" y="179">邊長 c</text></g><polygon class="proof-piece p1"  points="20,20 180,20 20,140"/><polygon class="proof-piece p2"  points="300,20 300,180 180,20"/><polygon class="proof-piece p3"  points="300,300 140,300 300,180"/><polygon class="proof-piece p4"  points="20,300 20,140 140,300"/><text class="proof-small" x="100" y="13">b</text><text class="proof-small" x="240" y="13">a</text><text class="proof-small" x="160" y="321">a + b</text><text class="proof-small" x="10" y="160" transform="rotate(-90 10 160)">a + b</text></svg></div><div class="proof-panel"><h4>重新排列（動畫）</h4><svg viewBox="0 0 320 334" role="img" aria-label="四個全等直角三角形排列在邊長 a 加 b 的正方形中"><rect class="proof-frame" x="20" y="20" width="280" height="280"/><g id="proof-c-area"><polygon class="proof-c" points="180,20 300,180 140,300 20,140"/><text class="proof-label" x="160" y="158" fill="#ffc96b">c²</text><text class="proof-small" x="160" y="179">邊長 c</text></g><g id="proof-ab-areas" opacity="0"><rect class="proof-a" x="180" y="20" width="120" height="120"/><rect class="proof-b" x="20" y="140" width="160" height="160"/><text class="proof-label" x="240" y="83">a²</text><text class="proof-label" x="100" y="224">b²</text></g><polygon class="proof-piece p1" id="proof-p1" points="20,20 180,20 20,140"/><polygon class="proof-piece p2" id="proof-p2" points="300,20 300,180 180,20"/><polygon class="proof-piece p3" id="proof-p3" points="300,300 140,300 300,180"/><polygon class="proof-piece p4" id="proof-p4" points="20,300 20,140 140,300"/><text class="proof-small" x="100" y="13">b</text><text class="proof-small" x="240" y="13">a</text><text class="proof-small" x="160" y="321">a + b</text><text class="proof-small" x="10" y="160" transform="rotate(-90 10 160)">a + b</text></svg></div></div>
  <div class="teach-equation" id="proof-equation">大正方形面積 = (a + b)²</div>
  <div class="teach-status" aria-live="off"><strong id="proof-step"></strong><p id="proof-note"></p></div><div class="teach-controls"><button class="action secondary" id="proof-toggle" type="button">暫停</button><button class="action secondary" id="proof-replay" type="button">重新播放</button><div class="teach-track" aria-hidden="true"><i id="proof-bar"></i></div><span class="teach-time" id="proof-time"></span></div>
  </div>
  <div class="concept-panel"><h3>一、準備四個完全相同的直角三角形</h3><p>設兩股為 a、b，斜邊為 c。每個三角形的面積為 ab ÷ 2。四個三角形合計面積是 2ab。兩種排列的大正方形邊長都為 a + b。</p></div>
  <div class="concept-panel"><h3>二、觀察第一次排列</h3><p>四個斜邊圍出的中央四邊形，每條邊都長 c；相鄰的兩個銳角互為餘角，因此中央四邊形的四個內角都是 90°，它是一個面積為 c² 的正方形。</p><div class="teach-equation">(a + b)² = 2ab + c²</div></div>
  <div class="concept-panel"><h3>三、觀察重新排列</h3><p>只平移三個三角形，第四個維持原位。四個三角形的形狀、大小和總面積都沒有改變，且大正方形也沒有改變。現在空出的區域變成兩個邊長分別為 a、b 的正方形。</p><div class="teach-equation">(a + b)² = 2ab + a² + b²</div></div>
  <div class="concept-panel"><h3>四、比較兩次剩下的面積</h3><p>大正方形的面積相同，扣除同樣的四個三角形後，第一次剩下 c²，第二次剩下 a² + b²，因此剩餘面積相等。</p><div class="formula-banner"><div class="formula">a² + b² = c²</div><p>證明完成！此關係對所有直角三角形皆成立。</p></div></div>
  `},
  {title:"直角坐標兩點距離公式",body:`
  <p class="lead">在直角坐標平面上，兩點之間的直線距離也能用畢氏定理計算。關鍵是：平移一條線段，不會改變它的長度。</p>
  <div class="diagram-shell"><div class="diagram-title"><h3>線段平移與距離公式</h3><span>動畫約 24 秒</span></div>
  <svg class="new-diagram" viewBox="0 0 510 385" role="img" aria-label="直角座標上的線段 AB 平移至原點，水平位移四單位，垂直位移三單位">
  <path class="coord-grid" d="M125 40V330"/><text class="coord-tick" x="125" y="352">1</text><path class="coord-grid" d="M180 40V330"/><text class="coord-tick" x="180" y="352">2</text><path class="coord-grid" d="M235 40V330"/><text class="coord-tick" x="235" y="352">3</text><path class="coord-grid" d="M290 40V330"/><text class="coord-tick" x="290" y="352">4</text><path class="coord-grid" d="M345 40V330"/><text class="coord-tick" x="345" y="352">5</text><path class="coord-grid" d="M400 40V330"/><text class="coord-tick" x="400" y="352">6</text><path class="coord-grid" d="M455 40V330"/><text class="coord-tick" x="455" y="352">7</text><path class="coord-grid" d="M70 275H465"/><text class="coord-tick" x="53" y="280">1</text><path class="coord-grid" d="M70 220H465"/><text class="coord-tick" x="53" y="225">2</text><path class="coord-grid" d="M70 165H465"/><text class="coord-tick" x="53" y="170">3</text><path class="coord-grid" d="M70 110H465"/><text class="coord-tick" x="53" y="115">4</text><path class="coord-grid" d="M70 55H465"/><text class="coord-tick" x="53" y="60">5</text><path class="coord-axis" d="M70 24V330H480 M64 36L70 24L76 36 M468 324L480 330L468 336"/><text class="coord-label" x="489" y="339">x</text><text class="coord-label" x="58" y="22">y</text><text class="coord-tick" x="59" y="351">0</text>
  <g id="dist-original">
  <path id="dist-original-line" class="coord-distance" d="M180 275L400 110"/>
  <g id="dist-original-legs" opacity="0"><path class="coord-guide" d="M180 275H400V110"/><path d="M386 275V261H400" stroke="#edf4ff" stroke-width="1.8" fill="none"/></g>
  <circle class="coord-dot" cx="180" cy="275" r="5"/><circle class="coord-dot" cx="400" cy="110" r="5"/>
  <text class="coord-label" x="170" y="263" text-anchor="end" id="dist-a-label">A(x₁, y₁)</text><text class="coord-label" x="400" y="94" text-anchor="middle" id="dist-b-label">B(x₂, y₂)</text>
  </g>
  <g id="dist-copy" opacity="0">
  <path d="M180 275H400V110Z" fill="rgba(108,168,255,.10)"/>
  <path class="coord-horizontal" d="M180 275H400"/><path class="coord-vertical" d="M400 275V110"/><path class="coord-distance" d="M180 275L400 110"/>
  <path d="M386 275V261H400" stroke="#edf4ff" stroke-width="2" fill="none"/>
  <circle class="coord-dot" cx="180" cy="275" r="5"/><circle class="coord-dot" cx="400" cy="110" r="5"/>
  </g>
  <g id="dist-final-labels" opacity="0">
  <text class="coord-label" x="76" y="314">A′</text>
  <text class="coord-label" x="280" y="150" text-anchor="end" id="dist-d-label">B′(x₂−x₁, y₂−y₁)</text>
  <text class="coord-label" x="180" y="312" text-anchor="middle" style="fill:var(--blue)" id="dist-x-label">|x₂−x₁|</text>
  <text class="coord-label" x="302" y="250" style="fill:var(--cyan)" id="dist-y-label">|y₂−y₁|</text>
  <text class="coord-label" x="163" y="230" text-anchor="middle" style="fill:var(--gold)" id="dist-length-label">d</text>
  </g></svg><div class="teach-equation" id="dist-equation">AB = d</div><div class="teach-status" aria-live="off"><strong id="dist-step"></strong><p id="dist-note"></p></div><div class="teach-controls"><button class="action secondary" id="dist-toggle" type="button">暫停</button><button class="action secondary" id="dist-replay" type="button">重新播放</button><div class="teach-track" aria-hidden="true"><i id="dist-bar"></i></div><span class="teach-time" id="dist-time"></span></div></div>
  <div class="concept-panel"><h3>一、將線段平移至原點</h3><p>設 A(x₁, y₁)、B(x₂, y₂)，同時對兩點的 x 坐標減去 x₁、y 坐標減去 y₁。A 變成 A′(0, 0)，B 變成 B′(x₂ − x₁, y₂ − y₁)。</p><p>兩個端點移動的方向與距離完全相同，所以 AB 與 A′B′ 的長度相等。</p></div>
  <div class="concept-panel"><h3>二、用兩股求斜邊</h3><p>水平線段長度為 |x₂ − x₁|，垂直線段長度為 |y₂ − y₁|。兩者互相垂直，因此斜線段 A′B′ 就是直角三角形的斜邊。</p><div class="teach-equation">d² = (x₂ − x₁)² + (y₂ − y₁)²</div><div class="formula-banner"><div class="formula" style="font-size:clamp(1.2rem,3.7vw,1.9rem)">d = √[(x₂ − x₁)² + (y₂ − y₁)²]</div><p>直角坐標兩點距離公式</p></div><p>即使坐標差為負數，平方後仍會得到相同的距離；若其中一個坐標差為零，也可以直接使用這個公式。</p></div>
  <div class="concept-panel"><h3>三、舉例：A(2, 1) 與 B(6, 4)</h3><p>將兩點同時向左平移 2 單位、向下平移 1 單位，得到 A′(0, 0)、B′(4, 3)。</p><p><strong style="color:var(--blue)">水平方向：</strong>|6 − 2| = 4<br><strong style="color:var(--cyan)">垂直方向：</strong>|4 − 1| = 3</p><div class="teach-equation">d = √(4² + 3²) = √25 = 5</div><p>因此 A、B 兩點的距離為 <strong style="color:var(--gold)">5 單位</strong>，正是第五段學過的 3-4-5 直角三角形。</p></div>
  `},
  {title:"簡單題｜長方形的對角線",body:`
  <div class="worked-example">
  <div class="example-shell" id="example-diagram">
    <p class="example-question">已知長方形 ABCD 的長 AB = 12 公分、寬 BC = 9 公分。求對角線 AC 的長度。</p>
    <svg class="example-svg" viewBox="0 0 500 350" role="img" aria-label="長方形 ABCD，長 12、寬 9"><polygon class="ex-outline" points="90,48 410,48 410,288 90,288"/><text class="ex-text" x="77" y="40">A</text><text class="ex-text" x="423" y="40">B</text><text class="ex-text" x="423" y="306">C</text><text class="ex-text" x="77" y="306">D</text><text class="ex-text" x="250" y="34">12</text><text class="ex-text" x="435" y="172">9</text><g class="ex-context" data-from="1"><path class="ex-aux" d="M90 48L410 288"/><path class="ex-right" d="M393 48V65H410"/></g><g class="ex-action" data-step="1"><polygon class="ex-reveal" points="90,48 410,48 410,288" fill="#55d6e8" fill-opacity=".18"/><path class="ex-highlight ex-trace ex-gold" pathLength="1" d="M90 48L410 288"/></g><g class="ex-action" data-step="2"><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M90 48H410"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M410 48V288"/></g><g class="ex-action" data-step="3"><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M90 48H410"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M410 48V288"/><path class="ex-highlight ex-trace ex-gold" pathLength="1" d="M90 48L410 288"/></g><g class="ex-action" data-step="4"><path class="ex-highlight ex-trace ex-gold" pathLength="1" d="M90 48L410 288"/></g><g class="ex-action" data-step="5"><path class="ex-highlight ex-trace ex-gold" pathLength="1" d="M90 48L410 288"/><text class="ex-text ex-gold-fill ex-reveal" x="242" y="190">15</text></g></svg>
    <div class="example-live" aria-live="polite"><strong id="example-live-title">先觀察題目</strong><p id="example-live-equation">點選下方詳解，或按「開始解題」。</p></div>
    <div class="example-controls"><button type="button" class="action secondary" id="example-prev">← 上一步</button><button type="button" class="action" id="example-next">開始解題 →</button><button type="button" class="action secondary" id="example-reset">重設圖形</button><span class="ex-count" id="example-count">0 / 5 步</span></div>
  </div>
  <h3>逐行詳解</h3><p class="section-intro">點擊任一行，即可在上方圖形重播該步驟的輔助線、重點邊長或面積動畫。</p>
  <div class="example-steps"><button type="button" class="example-step" data-ex-step="1" aria-pressed="false"><span class="ex-num">1</span><span><strong>畫出對角線 AC</strong><span class="ex-line">∠ABC = 90°</span><span class="ex-note">長方形的內角為直角，所以 AC 將長方形分出直角三角形 ABC。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="2" aria-pressed="false"><span class="ex-num">2</span><span><strong>確認兩股及斜邊</strong><span class="ex-line">AB = 12，BC = 9，AC = ?</span><span class="ex-note">AB、BC 互相垂直；AC 位於直角的對面。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="3" aria-pressed="false"><span class="ex-num">3</span><span><strong>套用畢氏定理</strong><span class="ex-line">AC² = 12² + 9²</span><span class="ex-note">要求的是斜邊，所以兩股平方後相加。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="4" aria-pressed="false"><span class="ex-num">4</span><span><strong>計算平方和</strong><span class="ex-line">AC² = 144 + 81 = 225</span><span class="ex-note">把兩個已知邊長平方並相加。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="5" aria-pressed="false"><span class="ex-num">5</span><span><strong>取正平方根</strong><span class="ex-line">AC = √225 = 15</span><span class="ex-note">線段長度為正，因此對角線長為 15 公分。</span></span><span class="ex-play" aria-hidden="true">▶</span></button></div>
  <div class="definition"><strong>答案：</strong>AC = 15 公分。</div>
  <p class="example-source">題型參考：<a href="https://www.junyiacademy.org/topics/j-m8a-diff-basic-ch2-3" target="_blank" rel="noopener">均一教育平台｜長方形對角線、直角三角形邊長</a>（依題型自行設計數值、圖形與解法。）</p>
  </div>`},
  {title:"進階題｜正三角形的高與面積",body:`
  <div class="worked-example">
  <div class="example-shell" id="example-diagram">
    <p class="example-question">已知正三角形 ABC 的三邊均為 10 公分，D 為 A 到 BC 的垂足。求：(1) 高 AD 的長度；(2) 三角形 ABC 的面積。</p>
    <svg class="example-svg" viewBox="0 0 500 380" role="img" aria-label="正三角形 ABC，三邊長均為 10"><polygon class="ex-outline" points="250,48 96,314.7358243656071 404,314.7358243656071"/><text class="ex-text" x="250" y="32">A</text><text class="ex-text" x="79" y="326.7358243656071">B</text><text class="ex-text" x="421" y="326.7358243656071">C</text><text class="ex-text" x="161" y="168">10</text><text class="ex-text" x="339" y="168">10</text><text class="ex-text" x="250" y="360">10</text><g class="ex-context" data-from="1"><path class="ex-aux" d="M250 48V314.7358243656071"/><path class="ex-right" d="M234 314.7358243656071V298.7358243656071H250"/><text class="ex-small" x="250" y="327.7358243656071">D</text></g><g class="ex-context" data-from="2"><text class="ex-text ex-blue-fill" x="173" y="300.7358243656071">5</text><text class="ex-text ex-blue-fill" x="327" y="300.7358243656071">5</text></g><g class="ex-context" data-from="4"><text class="ex-small ex-cyan-fill" x="267" y="205">5√3</text></g><g class="ex-action" data-step="1"><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M250 48V314.7358243656071"/></g><g class="ex-action" data-step="2"><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M96 314.7358243656071H404"/></g><g class="ex-action" data-step="3"><polygon class="ex-reveal" points="250,48 96,314.7358243656071 250,314.7358243656071" fill="#55d6e8" fill-opacity=".18"/><path class="ex-highlight ex-trace ex-gold" pathLength="1" d="M250 48L96 314.7358243656071"/><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M96 314.7358243656071H250"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M250 48V314.7358243656071"/></g><g class="ex-action" data-step="4"><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M250 48V314.7358243656071"/></g><g class="ex-action" data-step="5"><polygon class="ex-reveal" points="250,48 96,314.7358243656071 404,314.7358243656071" fill="#55d6e8" fill-opacity=".22"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M250 48V314.7358243656071"/><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M96 314.7358243656071H404"/></g><g class="ex-action" data-step="6"><polygon class="ex-reveal" points="250,48 96,314.7358243656071 404,314.7358243656071" fill="#ffc96b" fill-opacity=".22"/><text class="ex-text ex-gold-fill ex-reveal" x="250" y="126">25√3</text></g></svg>
    <div class="example-live" aria-live="polite"><strong id="example-live-title">先觀察題目</strong><p id="example-live-equation">點選下方詳解，或按「開始解題」。</p></div>
    <div class="example-controls"><button type="button" class="action secondary" id="example-prev">← 上一步</button><button type="button" class="action" id="example-next">開始解題 →</button><button type="button" class="action secondary" id="example-reset">重設圖形</button><span class="ex-count" id="example-count">0 / 6 步</span></div>
  </div>
  <h3>逐行詳解</h3><p class="section-intro">點擊任一行，即可在上方圖形重播該步驟的輔助線、重點邊長或面積動畫。</p>
  <div class="example-steps"><button type="button" class="example-step" data-ex-step="1" aria-pressed="false"><span class="ex-num">1</span><span><strong>從頂點 A 向底邊作高</strong><span class="ex-line">取 BC 的中點 D，AD ⟂ BC</span><span class="ex-note">正三角形的中線同時是高，所以兩側形成全等的直角三角形。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="2" aria-pressed="false"><span class="ex-num">2</span><span><strong>求底邊的一半</strong><span class="ex-line">BD = DC = 10 ÷ 2 = 5</span><span class="ex-note">中點把長度 10 的底邊平分。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="3" aria-pressed="false"><span class="ex-num">3</span><span><strong>對直角三角形 ABD 使用畢氏定理</strong><span class="ex-line">AD² + 5² = 10²</span><span class="ex-note">AB = 10 是斜邊，BD = 5 與 AD 是兩股。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="4" aria-pressed="false"><span class="ex-num">4</span><span><strong>求出三角形的高</strong><span class="ex-line">AD = √(100 − 25) = √75 = 5√3</span><span class="ex-note">取正平方根，再將根式化為最簡根式。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="5" aria-pressed="false"><span class="ex-num">5</span><span><strong>代入三角形面積公式</strong><span class="ex-line">面積 = 10 × 5√3 ÷ 2</span><span class="ex-note">使用整個正三角形的底長 10 與高 5√3，而非一半底長。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="6" aria-pressed="false"><span class="ex-num">6</span><span><strong>化簡答案</strong><span class="ex-line">面積 = 25√3</span><span class="ex-note">因此高為 5√3 公分，面積為 25√3 平方公分。</span></span><span class="ex-play" aria-hidden="true">▶</span></button></div>
  <div class="definition"><strong>答案：</strong>高為 5√3 公分；面積為 25√3 平方公分。</div>
  <p class="example-source">題型參考：<a href="https://www.junyiacademy.org/video/gYPvsht0WmE" target="_blank" rel="noopener">均一教育平台｜正三角形的高與面積</a>（依題型自行設計數值、圖形與解法。）</p>
  </div>`},
  {title:"困難題｜非等腰梯形的面積",body:`
  <div class="worked-example">
  <div class="example-shell" id="example-diagram">
    <p class="example-question">如圖，梯形 ABCD 的上底 AB = 10 公分、下底 DC = 24 公分，兩腰 AD = 13 公分、BC = 15 公分。已知由 A、B 向 DC 作垂線時，兩個垂足都在 DC 上。求梯形面積。</p>
    <svg class="example-svg" viewBox="0 0 500 350" role="img" aria-label="非等腰梯形，上底 10、下底 24、左腰 13、右腰 15"><polygon class="ex-outline" points="138,65 298,65 442,257 58,257"/><text class="ex-text" x="127" y="49">A</text><text class="ex-text" x="309" y="49">B</text><text class="ex-text" x="455" y="269">C</text><text class="ex-text" x="44" y="269">D</text><text class="ex-text" x="218" y="51">10</text><text class="ex-text" x="83" y="151">13</text><text class="ex-text" x="386" y="151">15</text><path class="ex-dimension" d="M58 303V291 M58 297H442 M442 303V291"/><text class="ex-text" x="250" y="320">24</text><g class="ex-context" data-from="1" data-until="6"><path class="ex-aux" d="M138 65V257 M298 65V257"/><path class="ex-right" d="M122 257V241H138 M298 241H314V257"/><text class="ex-small" x="138" y="276">E</text><text class="ex-small" x="298" y="276">F</text><text class="ex-text ex-cyan-fill" x="157" y="174">h</text><text class="ex-text ex-cyan-fill" x="318" y="174">h</text></g><g class="ex-context" data-from="2" data-until="6"><text class="ex-small ex-blue-fill" x="98" y="246">x</text><text class="ex-small" x="218" y="246">10</text><text class="ex-small ex-blue-fill" x="370" y="246">14−x</text></g><g class="ex-context" data-from="7"><path class="ex-aux" d="M138 65V257 M298 65V257"/><path class="ex-right" d="M122 257V241H138 M298 241H314V257"/><text class="ex-small" x="138" y="276">E</text><text class="ex-small" x="298" y="276">F</text><text class="ex-small ex-blue-fill" x="98" y="246">5</text><text class="ex-small" x="218" y="246">10</text><text class="ex-small ex-blue-fill" x="370" y="246">9</text></g><g class="ex-context" data-from="7" data-until="8"><text class="ex-text ex-cyan-fill" x="157" y="174">h</text><text class="ex-text ex-cyan-fill" x="318" y="174">h</text></g><g class="ex-context" data-from="9"><text class="ex-text ex-cyan-fill" x="157" y="174">12</text><text class="ex-text ex-cyan-fill" x="318" y="174">12</text></g><g class="ex-action" data-step="1"><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M138 65V257"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M298 65V257"/></g><g class="ex-action" data-step="2"><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M138 257H298"/><path class="ex-highlight ex-trace ex-gold" pathLength="1" d="M58 257H138"/><path class="ex-highlight ex-trace ex-gold" pathLength="1" d="M298 257H442"/></g><g class="ex-action" data-step="3"><polygon class="ex-reveal" points="138,65 138,257 58,257" fill="#55d6e8" fill-opacity=".18"/><path class="ex-highlight ex-trace ex-gold" pathLength="1" d="M58 257L138 65"/><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M58 257H138"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M138 65V257"/></g><g class="ex-action" data-step="4"><polygon class="ex-reveal" points="298,65 298,257 442,257" fill="#55d6e8" fill-opacity=".18"/><path class="ex-highlight ex-trace ex-gold" pathLength="1" d="M298 65L442 257"/><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M298 257H442"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M298 65V257"/></g><g class="ex-action" data-step="5"><polygon class="ex-reveal" points="138,65 138,257 58,257" fill="#55d6e8" fill-opacity=".18"/><polygon class="ex-reveal" points="298,65 298,257 442,257" fill="#55d6e8" fill-opacity=".18"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M138 65V257"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M298 65V257"/></g><g class="ex-action" data-step="6"><polygon class="ex-reveal" points="138,65 138,257 58,257" fill="#55d6e8" fill-opacity=".18"/><polygon class="ex-reveal" points="298,65 298,257 442,257" fill="#55d6e8" fill-opacity=".18"/></g><g class="ex-action" data-step="7"><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M58 257H138"/><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M298 257H442"/></g><g class="ex-action" data-step="8"><polygon class="ex-reveal" points="138,65 138,257 58,257" fill="#55d6e8" fill-opacity=".18"/><path class="ex-highlight ex-trace ex-gold" pathLength="1" d="M58 257L138 65"/><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M58 257H138"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M138 65V257"/></g><g class="ex-action" data-step="9"><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M138 65V257"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M298 65V257"/></g><g class="ex-action" data-step="10"><polygon class="ex-reveal" points="138,65 298,65 442,257 58,257" fill="#ffc96b" fill-opacity=".18"/><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M138 65H298"/><path class="ex-highlight ex-trace ex-blue" pathLength="1" d="M58 257H442"/><path class="ex-highlight ex-trace ex-cyan" pathLength="1" d="M138 65V257"/></g><g class="ex-action" data-step="11"><polygon class="ex-reveal" points="138,65 298,65 442,257 58,257" fill="#ffc96b" fill-opacity=".25"/><text class="ex-text ex-gold-fill ex-reveal" x="251" y="123">204</text></g></svg>
    <div class="example-live" aria-live="polite"><strong id="example-live-title">先觀察題目</strong><p id="example-live-equation">點選下方詳解，或按「開始解題」。</p></div>
    <div class="example-controls"><button type="button" class="action secondary" id="example-prev">← 上一步</button><button type="button" class="action" id="example-next">開始解題 →</button><button type="button" class="action secondary" id="example-reset">重設圖形</button><span class="ex-count" id="example-count">0 / 11 步</span></div>
  </div>
  <h3>逐行詳解</h3><p class="section-intro">點擊任一行，即可在上方圖形重播該步驟的輔助線、重點邊長或面積動畫。</p>
  <div class="example-steps"><button type="button" class="example-step" data-ex-step="1" aria-pressed="false"><span class="ex-num">1</span><span><strong>作兩條垂直的高</strong><span class="ex-line">AE ⟂ DC，BF ⟂ DC，AE = BF = h</span><span class="ex-note">由 A、B 向下底 DC 作垂線，垂足 E、F 都在下底上。兩條高相等。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="2" aria-pressed="false"><span class="ex-num">2</span><span><strong>利用上下底長度設未知數</strong><span class="ex-line">EF = 10；DE + FC = 24 − 10 = 14</span><span class="ex-note">ABFE 是長方形。令 DE = x，則 FC = 14 − x。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="3" aria-pressed="false"><span class="ex-num">3</span><span><strong>在左側直角三角形 ADE 使用畢氏定理</strong><span class="ex-line">h² = 13² − x² = 169 − x²</span><span class="ex-note">AD = 13 為斜邊，DE = x 為水平股。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="4" aria-pressed="false"><span class="ex-num">4</span><span><strong>在右側直角三角形 BFC 使用畢氏定理</strong><span class="ex-line">h² = 15² − (14 − x)² = 225 − (14 − x)²</span><span class="ex-note">BC = 15 為斜邊，FC = 14 − x 為水平股。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="5" aria-pressed="false"><span class="ex-num">5</span><span><strong>兩條高相等，聯立等式</strong><span class="ex-line">169 − x² = 225 − (14 − x)²</span><span class="ex-note">兩個算式皆等於同一個 h²，因此可以令它們相等。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="6" aria-pressed="false"><span class="ex-num">6</span><span><strong>展開括號並消去平方項</strong><span class="ex-line">169 − x² = 29 + 28x − x²</span><span class="ex-note">(14 − x)² = 196 − 28x + x²；右式展開後，兩邊的 −x² 可消去。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="7" aria-pressed="false"><span class="ex-num">7</span><span><strong>求出兩側的水平股</strong><span class="ex-line">140 = 28x，x = 5；14 − x = 9</span><span class="ex-note">左側水平股為 5、右側水平股為 9，兩者總和為 14。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="8" aria-pressed="false"><span class="ex-num">8</span><span><strong>將 x 代回左側等式</strong><span class="ex-line">h² = 169 − 5² = 144</span><span class="ex-note">已知左側水平股為 5，代回畢氏定理即可求高的平方。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="9" aria-pressed="false"><span class="ex-num">9</span><span><strong>求出梯形的高</strong><span class="ex-line">h = √144 = 12</span><span class="ex-note">高必須為正；也可驗算 9² + 12² = 15²。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="10" aria-pressed="false"><span class="ex-num">10</span><span><strong>代入梯形面積公式</strong><span class="ex-line">面積 = (10 + 24) × 12 ÷ 2</span><span class="ex-note">梯形面積為上下底和乘以高，再除以 2。</span></span><span class="ex-play" aria-hidden="true">▶</span></button><button type="button" class="example-step" data-ex-step="11" aria-pressed="false"><span class="ex-num">11</span><span><strong>計算最終面積</strong><span class="ex-line">面積 = 34 × 6 = 204</span><span class="ex-note">因此這個非等腰梯形的面積為 204 平方公分。</span></span><span class="ex-play" aria-hidden="true">▶</span></button></div>
  <div class="definition"><strong>答案：</strong>高為 12 公分；面積為 204 平方公分。</div>
  <p class="example-source">題型參考：<a href="https://www.naer.edu.tw/upload/1/16/doc/2021/%E6%95%B8%E5%AD%B8%E9%A0%98%E5%9F%9F%E8%AA%B2%E7%A8%8B%E6%89%8B%E5%86%8A%EF%BC%88113%E5%B9%B43%E6%9C%88%E6%9B%B4%E6%96%B0%E7%89%88%EF%BC%89.pdf" target="_blank" rel="noopener">國家教育研究院數學領域課程手冊（S-8-6、S-8-7、特殊四邊形）</a>；<a href="https://www.ehanlin.com.tw/app/keyword/%E5%9C%8B%E4%B8%AD/%E6%95%B8%E5%AD%B8/%E6%A2%AF%E5%BD%A2.html" target="_blank" rel="noopener">翰林雲端學院｜梯形</a>（依題型自行設計數值、圖形與解法。）</p>
  </div>`}
  ];
  let current=0;
  document.body.classList.add('home-active');

  // Draw all three accurate interior-angle arcs and labels for each annotated triangle.
  function drawAngleAnnotations(){
  const NS='http://www.w3.org/2000/svg';
  document.querySelectorAll('.angle-annotation').forEach(group=>{
    group.replaceChildren();
    const points=group.dataset.points.split(';').map(pair=>pair.split(',').map(Number));
    points.forEach((vertex,index)=>{
    const p1=points[(index+1)%3], p2=points[(index+2)%3];
    const a=Math.atan2(p1[1]-vertex[1],p1[0]-vertex[0]);
    const b=Math.atan2(p2[1]-vertex[1],p2[0]-vertex[0]);
    let delta=b-a;
    while(delta<=-Math.PI) delta+=Math.PI*2;
    while(delta>Math.PI) delta-=Math.PI*2;
    const angle=Math.abs(delta)*180/Math.PI;
    const radius=16, start=a, end=a+delta;
    const x1=vertex[0]+radius*Math.cos(start), y1=vertex[1]+radius*Math.sin(start);
    const x2=vertex[0]+radius*Math.cos(end), y2=vertex[1]+radius*Math.sin(end);
    const arc=document.createElementNS(NS,'path');
    arc.setAttribute('d',`M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 0 ${delta>0?1:0} ${x2.toFixed(2)} ${y2.toFixed(2)}`);
    group.appendChild(arc);
    const mid=a+delta/2, labelRadius=34;
    const label=document.createElementNS(NS,'text');
    label.setAttribute('x',(vertex[0]+labelRadius*Math.cos(mid)).toFixed(2));
    label.setAttribute('y',(vertex[1]+labelRadius*Math.sin(mid)+5).toFixed(2));
    label.textContent=`${Math.round(angle)}°`;
    group.appendChild(label);
    });
  });
  }

  // A moving star current with drifting triangle constellations.
  (function startCosmos(){
  const canvas=document.getElementById('cosmosCanvas');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  let width=0,height=0,dpr=1,last=0,stars=[],triangles=[];
  const rand=(min,max)=>Math.random()*(max-min)+min;
  function resize(){
    dpr=Math.min(window.devicePixelRatio||1,2);
    width=window.innerWidth;height=window.innerHeight;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    stars=Array.from({length:Math.max(150,Math.floor(width*height/6500))},()=>({x:rand(0,width),y:rand(0,height),r:rand(.45,1.8),speed:rand(24,92),twinkle:rand(0,Math.PI*2),alpha:rand(.28,.95)}));
    triangles=Array.from({length:34},()=>({x:rand(0,width),y:rand(0,height),size:rand(18,76),speed:rand(18,52),rot:rand(0,Math.PI*2),spin:rand(-.16,.16),sides:3,skew:[1,rand(.62,1.08),rand(.72,1.22)],alpha:rand(.09,.27),hue:Math.random()<.5?190:215}));
  }
  function draw(time){
    const dt=Math.min((time-last)/1000||0,.04);last=time;
    ctx.clearRect(0,0,width,height);
    // Subtle luminous nebula haze, refreshed each frame for a soft deep-space look.
    const haze=ctx.createRadialGradient(width*.52,height*.48,0,width*.52,height*.48,Math.max(width,height)*.72);
    haze.addColorStop(0,'rgba(28,66,119,0.07)');haze.addColorStop(1,'rgba(4,8,22,0)');
    ctx.fillStyle=haze;ctx.fillRect(0,0,width,height);
    for(const s of stars){
    s.x-=s.speed*dt;s.y+=s.speed*.10*dt;s.twinkle+=dt*2.2;
    if(s.x<-5){s.x=width+5;s.y=rand(0,height)}
    if(s.y>height+5)s.y=-5;
    const alpha=s.alpha*(.72+.28*Math.sin(s.twinkle));
    ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(218,239,255,${alpha})`;ctx.fill();
    if(s.r>1.45){ctx.strokeStyle=`rgba(128,211,255,${alpha*.5})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(s.x-4,s.y);ctx.lineTo(s.x+4,s.y);ctx.moveTo(s.x,s.y-4);ctx.lineTo(s.x,s.y+4);ctx.stroke()}
    }
    for(const t of triangles){
    t.x-=t.speed*dt;t.y+=t.speed*.16*dt;t.rot+=t.spin*dt;
    if(t.x<-t.size*2){t.x=width+t.size;t.y=rand(0,height)}
    if(t.y>height+t.size)t.y=-t.size;
    ctx.save();ctx.translate(t.x,t.y);ctx.rotate(t.rot);ctx.beginPath();
    for(let i=0;i<t.sides;i++){const a=-Math.PI/2+i*Math.PI*2/3;const radius=t.size*t.skew[i];const x=Math.cos(a)*radius,y=Math.sin(a)*radius;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
    ctx.closePath();ctx.strokeStyle=`hsla(${t.hue},90%,75%,${t.alpha})`;ctx.lineWidth=1.15;ctx.shadowBlur=8;ctx.shadowColor='rgba(84,190,255,.3)';ctx.stroke();ctx.restore();
    }
    requestAnimationFrame(draw);
  }
  resize();window.addEventListener('resize',resize,{passive:true});requestAnimationFrame(draw);
  })();


  // One timeline per new lesson. Hold the final diagram until replay; cancel on navigation.
  let stopTeachingAnimation=null;
  function clearTeachingAnimation(){if(stopTeachingAnimation){stopTeachingAnimation();stopTeachingAnimation=null}}
  function initTeachingAnimation(kind){
  const $=id=>document.getElementById(id);
  const proof=kind==='proof',duration=proof?25:24;
  const step=$(kind+'-step'),note=$(kind+'-note'),eq=$(kind+'-equation'),bar=$(kind+'-bar'),clock=$(kind+'-time'),toggle=$(kind+'-toggle'),replay=$(kind+'-replay');
  let frame=0,elapsed=0,last=null,playing=true,disposed=false,stage=-1;
  const clamp=n=>Math.max(0,Math.min(1,n));
  const ease=n=>{n=clamp(n);return n*n*(3-2*n)};
  const alpha=(el,n)=>el.setAttribute('opacity',String(clamp(n)));
  const move=(el,x,y)=>el.setAttribute('transform','translate('+x+' '+y+')');
  function caption(i,title,desc,formula){
    if(stage!==i){stage=i;step.textContent=title;note.textContent=desc;eq.textContent=formula}
  }
  function renderProof(t){
    const p3=ease((t-4)/5),p24=ease((t-9)/5);
    move($('proof-p3'),-120*p3,-160*p3);
    move($('proof-p2'),0,120*p24);move($('proof-p4'),160*p24,0);
    alpha($('proof-c-area'),1-clamp((t-3.5)/.5));
    alpha($('proof-ab-areas'),clamp((t-14)/.8));
    if(t<4)caption(0,'① 原始排列','兩邊的大正方形大小相同，各由四個全等三角形與中央的 c² 正方形組成。','(a + b)² = 2ab + c²');
    else if(t<9)caption(1,'② 平移右下角三角形','把右下角的三角形往左上方移動，使它與左上角的三角形拼成一個長方形。','四個三角形的總面積 = 2ab');
    else if(t<14)caption(2,'③ 平移其餘兩個三角形','右上角向下移動、左下角向右移動，兩者在右下區域拼成另一個長方形。','外框的面積不變');
    else if(t<19)caption(3,'④ 觀察空出的兩個正方形','右上青色正方形的面積是 a²，左下藍色正方形的面積是 b²。','(a + b)² = 2ab + a² + b²');
    else caption(4,'⑤ 證明完成','兩邊都扣除同樣的四個三角形，剩餘面積必然相等。','a² + b² = c²');
  }
  function renderDist(t){
    const copy=$('dist-copy'),orig=$('dist-original'),origLine=$('dist-original-line');
    const progress=ease((t-7)/5);
    alpha($('dist-original-legs'),clamp((t-3)/.7));
    alpha(copy,clamp((t-6.5)/.5));
    move(copy,-110*progress,55*progress);
    alpha(orig,1-.50*progress);
    origLine.setAttribute('stroke-dasharray',t>=7?'7 5':'none');
    alpha($('dist-final-labels'),clamp((t-12)/.6));
    const numeric=t>=19;
    $('dist-a-label').textContent=numeric?'A(2, 1)':'A(x₁, y₁)';
    $('dist-b-label').textContent=numeric?'B(6, 4)':'B(x₂, y₂)';
    $('dist-d-label').textContent=numeric?'B′(4, 3)':'B′(x₂−x₁, y₂−y₁)';
    $('dist-x-label').textContent=numeric?'4':'|x₂−x₁|';
    $('dist-y-label').textContent=numeric?'3':'|y₂−y₁|';
    $('dist-length-label').textContent=numeric?'5':'d';
    if(t<3)caption(0,'① 連接兩點','金色線段 AB 就是我們要計算的直線距離。','AB = d');
    else if(t<7)caption(1,'② 畫出水平、垂直輔助線','兩點的 x 坐標差與 y 坐標差，形成兩條互相垂直的股。','水平差 = |x₂−x₁|；垂直差 = |y₂−y₁|');
    else if(t<12)caption(2,'③ 整個三角形平移','把 A、B 與兩條輔助線同時平移 (−x₁, −y₁)，平移前後金色斜邊的長度不變。','AB = A′B′');
    else if(t<19)caption(3,'④ 代入畢氏定理','平移後 A′ 在原點，B′ 的坐標就是原本的兩個坐標差。','d = √[(x₂−x₁)² + (y₂−y₁)²]');
    else caption(4,'⑤ 實際例子：A(2, 1)、B(6, 4)','兩點同時向左 2、向下 1，得到 A′(0,0)、B′(4,3)，水平長 4、垂直長 3。','d = √(4² + 3²) = 5');
  }
  function render(){
    (proof?renderProof:renderDist)(elapsed);
    bar.style.width=(elapsed/duration*100)+'%';
    clock.textContent=Math.floor(elapsed)+' / '+duration+' 秒';
    toggle.textContent=elapsed>=duration?'播放完成':playing?'暫停':'繼續';
    toggle.disabled=elapsed>=duration;
  }
  function tick(now){
    if(disposed||!playing)return;
    if(last!==null)elapsed=Math.min(duration,elapsed+(now-last)/1000);
    last=now;
    if(elapsed>=duration)playing=false;
    render();if(playing)frame=requestAnimationFrame(tick);
  }
  function start(){if(disposed)return;playing=true;last=null;render();frame=requestAnimationFrame(tick)}
    toggle.onclick=()=>{if(playing){playing=false;cancelAnimationFrame(frame);render()}else if(elapsed<duration)start()};
    replay.onclick=()=>{cancelAnimationFrame(frame);elapsed=0;stage=-1;start()};
    stopTeachingAnimation=()=>{disposed=true;playing=false;cancelAnimationFrame(frame)};
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){elapsed=duration;playing=false;render()}else start();
  }


  function initWorkedExample(){
  const root=document.querySelector('.worked-example');if(!root)return;
  const rows=[...root.querySelectorAll('.example-step')], contexts=[...root.querySelectorAll('.ex-context')], actions=[...root.querySelectorAll('.ex-action')];
  const panel=root.querySelector('#example-diagram'),prev=root.querySelector('#example-prev'),next=root.querySelector('#example-next'),reset=root.querySelector('#example-reset'),count=root.querySelector('#example-count'),title=root.querySelector('#example-live-title'),eq=root.querySelector('#example-live-equation');
  let selected=0;
  function choose(n,scroll=false){
    selected=Math.max(0,Math.min(rows.length,n));
    contexts.forEach(g=>g.classList.toggle('is-visible',selected>=Number(g.dataset.from)&&(!g.dataset.until||selected<=Number(g.dataset.until))));
    actions.forEach(g=>g.classList.remove('is-visible'));
    // Force style flush before toggling the selected overlay; clicking the same line replays it.
    void panel.offsetWidth;
    actions.filter(g=>Number(g.dataset.step)===selected).forEach(g=>g.classList.add('is-visible'));
    rows.forEach((r,i)=>{r.classList.toggle('selected',i===selected-1);r.setAttribute('aria-pressed',String(i===selected-1))});
    if(selected){const r=rows[selected-1];title.textContent='第 '+selected+' 步｜'+r.querySelector('strong').textContent;eq.textContent=r.querySelector('.ex-line').textContent}
    else{title.textContent='先觀察題目';eq.textContent='點選下方詳解，或按「開始解題」。'}
    prev.disabled=selected===0;next.disabled=selected===rows.length;
    next.textContent=selected===0?'開始解題 →':selected===rows.length?'解題完成 ✓':'下一步 →';
    count.textContent=selected+' / '+rows.length+' 步';
    if(scroll){
    const r=panel.getBoundingClientRect();
    if(r.top<0||r.top>window.innerHeight*.3){panel.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}
    }
  }
  rows.forEach((r,i)=>r.addEventListener('click',()=>choose(i+1,true)));
  prev.onclick=()=>choose(selected-1);next.onclick=()=>choose(selected+1);reset.onclick=()=>choose(0);
  choose(0);
  }


  // Three classroom-friendly, mathematically safe 45-card presets.
  // All entries are squared lengths; presets rotate between games.
  // Across the three presets all eight special triangles from lesson 5 appear.
  const FISH_DECKS=[
  // A: 3-4-5, 5-12-13, 7-24-25, 8-15-17, 1-√3-2.
  [[9,16,25],[1,3,4],[64,225,289],[25,144,169],[49,576,625],
    [1,16,17],[3,16,19],[1,16,17],[9,16,25],[64,225,289],
    [25,144,169],[1,3,4],[1,3,4],[3,16,19],[1,16,17]],
  // B: similar integer triangles, plus 1-1-√2 and small radical matches.
  [[9,16,25],[1,1,2],[64,225,289],[49,576,625],[25,144,169],
    [2,2,4],[2,9,11],[1,1,2],[64,225,289],[1,1,2],
    [2,2,4],[2,9,11],[9,16,25],[2,2,4],[25,144,169]],
  // C: remaining taught triangles, including 9-40-41 and 20-21-29 once each.
  [[81,1600,1681],[400,441,841],[49,576,625],[49,576,625],
    [25,144,169],[25,144,169],[25,144,169],[25,144,169],
    [5,6,11],[5,6,11],[5,11,16],[4,7,11],[11,14,25],[4,11,15],[4,11,15]]
  ];
  let fishDeckIndex=0;
  const FISH_LEVELS=[
  {name:'初學漁手',capacity:3,use:0,forget:.35},
  {name:'見習漁手',capacity:7,use:.48,forget:.16},
  {name:'熟練漁手',capacity:14,use:.77,forget:.06},
  {name:'資深漁手',capacity:26,use:.96,forget:0},
  {name:'釣魚大師',capacity:45,use:1,forget:0}
  ];
  const FISH_PROGRESS_KEY='pythagoreanFishCpuProgressV1';
  let fishSessionCompleted=[];
  function fishReadProgress(){
    let stored=[];
    try{
      const raw=localStorage.getItem(FISH_PROGRESS_KEY);
      const parsed=raw?JSON.parse(raw):null;
      if(parsed&&Array.isArray(parsed.completed))stored=parsed.completed.map(Number).filter(n=>Number.isInteger(n)&&n>=1&&n<=5);
    }catch(e){}
    return {completed:[...new Set([...stored,...fishSessionCompleted])].sort((a,b)=>a-b)};
  }
  function fishUnlockedThrough(progress=fishReadProgress()){
    let unlocked=1;
    while(unlocked<5&&progress.completed.includes(unlocked))unlocked++;
    return unlocked;
  }
  function fishLevelUnlocked(level){return Number(level)<=fishUnlockedThrough();}
  function fishMarkLevelComplete(level){
    const progress=fishReadProgress();
    if(!progress.completed.includes(level))progress.completed.push(level);
    progress.completed.sort((a,b)=>a-b);
    fishSessionCompleted=progress.completed.slice();
    try{localStorage.setItem(FISH_PROGRESS_KEY,JSON.stringify(progress))}catch(e){}
    return progress;
    }
    let fishGame=null,fishMenuPage='mode',fishSession=0;
    const fishId=id=>document.getElementById(id);
    function fishLabel(n){
    for(let k=Math.floor(Math.sqrt(n));k>=1;k--)if(n%(k*k)===0){
      const r=n/(k*k);return r===1?String(k):(k===1?'':String(k))+'√'+r;
    }
  }
  function fishSquareLabel(n){const v=fishLabel(n);return v.includes('√')?'('+v+')²':v+'²'}
  function fishSorted(cards){return cards.map(c=>typeof c==='number'?c:c.sq).sort((a,b)=>a-b)}
  function fishValid(cards){if(cards.length!==3)return false;const [a,b,c]=fishSorted(cards);return a>0&&a+b===c}
  function fishFormula(cards){const [a,b,c]=fishSorted(cards);return fishSquareLabel(a)+' + '+fishSquareLabel(b)+(a+b===c?' = ':' ≠ ')+fishSquareLabel(c)}
  function fishShuffle(a,rng=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  function fishDeck(rng=Math.random,groups=FISH_DECKS[0]){return fishShuffle(groups.flat(),rng).map((sq,id)=>({id,sq,label:fishLabel(sq),taken:false,flipped:false}))}
  // A legal triple must be one of the preset types. Each type also has at
  // least one exclusive squared length (anchor). Even if other lengths are
  // shared, a legal triple can only consume an existing complete type:
  // after removal the remaining multiset is exactly the old deck minus one
  // declared triple. Induction guarantees every legal removal is safe.
  function fishCheckDeck(groups=FISH_DECKS[0]){
    const typeKey=t=>fishSorted(t).join(',');
    if(groups.length!==15||groups.some(t=>!fishValid(t)))return false;
    const types=[...new Set(groups.map(typeKey))].map(t=>t.split(',').map(Number));
    if(types.some(t=>!t.some(n=>types.filter(other=>other.includes(n)).length===1)))return false;
    const raw=groups.flat(),allowed=new Set(groups.map(typeKey));
    if(raw.length!==45)return false;
    for(let a=0;a<raw.length;a++)for(let b=a+1;b<raw.length;b++)for(let c=b+1;c<raw.length;c++){
      const t=[raw[a],raw[b],raw[c]];if(fishValid(t)&&!allowed.has(typeKey(t)))return false;
    }
    return true;
  }

  // Shared modal, using the browser's top layer (not a native message box).
  let appDialogState=null;
  function openAppDialog({title,message,icon='!',actions}){
    const dialog=fishId('app-dialog');
    if(dialog.open)return;
    const g=fishGame;
    if(g)fishPauseTimers(g);
    appDialogState={game:g,focus:document.activeElement};
    fishId('app-dialog-title').textContent=title;
    fishId('app-dialog-message').textContent=message;
    fishId('app-dialog-icon').textContent=icon;
    const target=fishId('app-dialog-actions');target.replaceChildren();
    for(const a of actions){
      const button=document.createElement('button');button.type='button';
      button.className='action '+(a.kind==='danger'?'danger':a.kind==='primary'?'':'secondary');
      button.textContent=a.label;
      button.addEventListener('click',()=>closeAppDialog(a.run||null));
      target.appendChild(button);
    }
    dialog.showModal();
    target.querySelector('button')?.focus();
  }
  function closeAppDialog(action=null){
    const dialog=fishId('app-dialog');
    if(!appDialogState)return;
    const state=appDialogState;appDialogState=null;
    if(dialog.open)dialog.close();
    if(state.game===fishGame&&state.game)fishResumeTimers(state.game);
    if(action)action();
    else if(state.focus?.isConnected)state.focus.focus();
  }
  function appNotice(title,message){
    openAppDialog({title,message,icon:'i',actions:[{label:'我知道了',kind:'primary'}]});
  }
  fishId('app-dialog').addEventListener('cancel',event=>{event.preventDefault();closeAppDialog()});

  function fishShowScreen(id){
    clearTeachingAnimation();
    document.querySelectorAll('main>.screen').forEach(s=>s.classList.toggle('active',s.id===id));
    document.body.classList.toggle('home-active',id==='homeScreen');
    window.scrollTo({top:0,behavior:'instant'});
  }
  function stopFishGame(){
    fishSession++;
    if(fishGame){fishGame.timers.forEach(job=>{if(job.id!==null)clearTimeout(job.id)});fishGame.timers.clear();fishGame.flights.forEach(el=>el.remove());fishGame.flights.clear()}
    fishGame=null;fishId('fish-result').hidden=true;
  }
  function fishMenuBack(){if(fishMenuPage==='level')openFishMenu('mode');else {stopFishGame();fishShowScreen('homeScreen')}}
  function openFishMenu(page='mode'){
    stopFishGame();fishMenuPage=page;fishShowScreen('fishMenuScreen');
    const title=fishId('fish-menu-title'),subtitle=fishId('fish-menu-subtitle'),content=fishId('fish-menu-content');
    if(page==='level'){
      title.textContent='電腦對戰｜逐關挑戰';subtitle.textContent='通過目前關卡，才能解鎖下一關；已通關的關卡會留下星星。';
      const progress=fishReadProgress(),unlockedThrough=fishUnlockedThrough(progress);
      content.innerHTML='<div class="fish-level-grid">'+FISH_LEVELS.map((l,i)=>{
      const n=i+1,completed=progress.completed.includes(n),unlocked=n<=unlockedThrough;
      const status=completed?'<span class="fish-level-star" aria-label="已通關">★</span>':unlocked?'<span class="fish-level-open">可挑戰</span>':'<span class="fish-level-lock" aria-hidden="true">🔒</span>';
      const action=unlocked?'onclick="startFishGame(\'cpu\','+n+')"':'disabled aria-disabled="true"';
      const note=completed?'已通關・可再次挑戰':unlocked?'挑戰目前關卡':'通過第 '+(n-1)+' 關後解鎖';
      return '<button class="fish-level'+(completed?' completed':'')+(!unlocked?' locked':'')+'" '+action+'><span class="fish-level-status">'+status+'</span><strong>第 '+n+' 關</strong><small>'+l.name+'</small><em>'+note+'</em></button>';
      }).join('')+'</div><p class="fish-level-progress">已通關 '+progress.completed.length+' / 5 關</p><p class="diagram-caption">電腦只根據曾經翻開的牌進行記憶與推理，不會偷看蓋著的牌。</p>';
    }else if(page==='rules'){
      title.textContent='遊戲規則';subtitle.textContent='記住數字的位置，找出符合畢氏定理的三張牌。';
      content.innerHTML='<div class="concept-panel"><h3>怎麼得分？</h3><p>紅、藍雙方輪流翻三張牌，將三個邊長由小到大排列為 a、b、c。如果 a² + b² = c²，便能收走三張牌並獲得 1 分。</p><div class="formula-banner"><div class="formula">3² + 4² = 5²</div><p>例如翻出 3、4、5，就是一組成功的配對。</p></div><p>如果不符合公式，三張牌展示兩秒後蓋回。每輪翻完三張後都換另一方，無論得分與否。45 張牌共可組成 15 組，收完後分數較高的一方獲勝。</p></div><div class="fish-menu-footer"><button class="action" onclick="openFishMenu(\'mode\')">開始遊戲</button></div>';
    }else if(page==='history'){
      title.textContent='畢氏定理的故事';subtitle.textContent='這個關係，比「畢氏」這個名字還要古老。';
      content.innerHTML=`
      <article class="history-intro"><p>畢氏定理不是某一天突然從某個人的腦袋裡蹦出來的。很久很久以前，不同地方的人早就在測量土地、建造房屋、觀察天象時，摸索直角三角形的邊長關係。接下來登場的五位數學家，各自留下了不同的線索。先提醒：故事中的趣味對白是為了幫助理解而設計的情境，不是歷史人物的真實語錄。</p></article>
      <div class="history-timeline history-people">
        <section class="history-item history-person"><div class="history-portrait"><img src="/static/image/Pythagoras.png" alt="畢達哥拉斯人物插圖" loading="eager" decoding="async" width="210" height="280"></div><div class="history-copy"><div class="history-date">古希臘・約西元前 6 世紀</div><h3>畢達哥拉斯｜數字界的神祕社團社長</h3><p>想像一下，有個社團把「數字」看得超級重要，連音樂好不好聽，都想用數字比例研究看看。這就是後世常說的畢達哥拉斯學派。畢達哥拉斯約生活於西元前 6 世紀，活動重心在義大利南部的克羅頓；他所創立的團體有嚴格的生活規範，也相信數字能揭示世界的秩序。</p><p>至於畢氏定理呢？名字雖然掛在他身上，但別急著把獎牌頒給他本人！畢達哥拉斯沒有留下著作，現存早期資料也無法證明他親自發現或證明了這個定理。更早的巴比倫數學已經掌握相關數值關係。所以比較公平的說法是：這個定理與畢達哥拉斯學派有歷史關聯，但「由畢達哥拉斯一人首創」並非已證實的事實。</p><div class="history-fact"><strong>史實提醒</strong>：畢達哥拉斯的生平資料稀少；他是否親自證明畢氏定理，至今無法確定。</div><a href="https://plato.stanford.edu/entries/pythagoras/" target="_blank" rel="noopener">延伸閱讀：Stanford Encyclopedia of Philosophy｜Pythagoras</a></div></section>
        <section class="history-item history-person"><div class="history-portrait"><img src="/static/image/Euclid.png" alt="歐幾里得人物插圖" loading="eager" decoding="async" width="210" height="280"></div><div class="history-copy"><div class="history-date">古希臘・約西元前 300 年</div><h3>歐幾里得｜幾何界的證明控</h3><p>如果有人說：「這個圖形看起來就是這樣啊！」歐幾里得大概會接著問：「很好，那你能證明給我看嗎？」這句是我們替他安排的情境台詞，不是史料記載的對話；但它很適合形容《幾何原本》的精神：數學不能只靠看起來合理，還要一步一步推理。</p><p>歐幾里得約在西元前 300 年前後於亞歷山卓活動。他編纂的《幾何原本》第一卷命題 47，清楚證明了直角三角形中，斜邊上的正方形面積等於兩股上正方形面積的和。這是畢氏定理最著名的古典幾何證明之一。不過，歐幾里得也不是這個關係的最早發現者；他的重要貢獻，是把幾何知識整理成有系統的定義、命題與證明。</p><div class="history-fact"><strong>史實提醒</strong>：《幾何原本》第一卷命題 47 的證明確實流傳至今；歐幾里得個人的生平則所知不多。</div><a href="https://mathcs.clarku.edu/~djoyce/elements/bookI/propI47.html" target="_blank" rel="noopener">延伸閱讀：Euclid's Elements｜Book I, Proposition 47</a></div></section>
        <section class="history-item history-person"><div class="history-portrait"><img src="/static/image/ZhaoShuang.png" alt="趙爽人物插圖" loading="eager" decoding="async" width="210" height="280"></div><div class="history-copy"><div class="history-date">中國・約西元 3 世紀</div><h3>趙爽｜把證明變成一張圖的高手</h3><p>有些人解釋數學喜歡寫滿整面黑板；趙爽的招牌則是：來，先看圖！他為《周髀算經》作注，並以「勾股圓方圖」說明勾股關係。後世熟悉的「趙爽弦圖」，正是把直角三角形重新排列，讓面積關係一眼就能看出來的經典圖解。</p><p>把幾個全等的直角三角形搬來搬去，再比較外框與中間圖形的面積，就能看見勾股定理的道理。這種證明方式很像數學版的拼圖：每一塊都沒有變大、變小，只是換了位置，面積關係卻因此現形。趙爽的注文明確留下了這套推理文字；至於今日常見的圖形樣貌，版本與復原過程有歷史層次，不能把每一張現代重繪圖都當成原稿。</p><div class="history-fact"><strong>史實提醒</strong>：趙爽為《周髀算經》作注並留下勾股圓方圖的說明；其生卒年與詳細生平並不清楚。</div><a href="https://episte.math.ntu.edu.tw/articles/ar/ar_li031209_2/page3.html" target="_blank" rel="noopener">延伸閱讀：中央研究院數學研究所相關數學史文章</a> ・ <a href="https://old.maa.org/press/periodicals/convergence/mathematical-treasures-zhoubi-suanjing" target="_blank" rel="noopener">MAA｜Zhoubi Suanjing</a></div></section>
        <section class="history-item history-person"><div class="history-portrait"><img src="/static/image/LiuHui.png" alt="劉徽人物插圖" loading="eager" decoding="async" width="210" height="280"></div><div class="history-copy"><div class="history-date">中國・三國時期，約西元 3 世紀</div><h3>劉徽｜看到答案還要追問「為什麼」的人</h3><p>有些數學書會告訴你「照這個步驟算，就會得到答案」。劉徽偏偏不滿足於此：步驟會算是一回事，背後的道理又是另一回事。他在《九章算術》的注釋中，不只解釋算法，也努力說明算法為什麼合理，並檢查近似值到底準不準。</p><p>劉徽的注釋通常繫年於西元 263 年。他也在勾股相關問題中運用圖形與推理，讓計算不只是背公式，而是能說出理由。他留下的《海島算經》則展示了如何運用勾股方法測量難以直接抵達的距離與高度。簡單說，他不只想知道「答案是多少」，還想知道「這個方法憑什麼可靠」。這種追根究柢的精神，放到今天仍然很有用。</p><div class="history-fact"><strong>史實提醒</strong>：劉徽的數學著作與注釋是重要史料；他的個人生活記錄很少，263 年的繫年也來自後世文獻記載。</div><a href="https://mathshistory.st-andrews.ac.uk/Biographies/Liu_Hui/" target="_blank" rel="noopener">延伸閱讀：MacTutor｜Liu Hui</a></div></section>
        <section class="history-item history-person"><div class="history-portrait"><img src="/static/image/Hippasus.png" alt="希帕索斯人物插圖" loading="eager" decoding="async" width="210" height="280"></div><div class="history-copy"><div class="history-date">古希臘・約西元前 5 世紀</div><h3>希帕索斯｜讓「所有數都能分數表示」破功的人</h3><p>想像畢達哥拉斯學派很喜歡整數比例，覺得世界的和諧可以用整數比描述。這時，一個問題登場了：正方形邊長是 1，對角線是多少？答案是 √2。它不是整數，也不能寫成兩個整數的比。數學世界突然多了一種不肯乖乖寫成分數的數，這就是無理數的故事。</p><p>希帕索斯是早期畢達哥拉斯學派人物，後世常把他和無理量的發現連在一起；但現存古代資料並沒有可靠地證明「√2 是他發現的」。更戲劇化的版本還說，他因洩漏無理數或正十二面體的秘密而被同伴丟進海裡。這個故事流傳很廣，卻混合了不同版本的傳說，學者也指出兩件事之間沒有可靠證據能直接連起來。</p><div class="history-fact history-legend"><strong>傳說，不是確定史實</strong>：希帕索斯發現無理數、因洩密而遭溺死的說法，都缺乏足夠證據；可以當作數學史傳說閱讀，不能當成已證實的生平事件。</div><a href="https://plato.stanford.edu/entries/pythagoreanism/" target="_blank" rel="noopener">延伸閱讀：Stanford Encyclopedia of Philosophy｜Pythagoreanism</a></div></section>
      </div>
      <div class="history-ending"><span class="history-label">五個名字，一段漫長的數學旅程</span><h3>數學不是一個人的獨角戲。</h3><p>畢達哥拉斯學派、歐幾里得、趙爽與劉徽，從不同角度探索與說明直角三角形的關係；希帕索斯的故事則提醒我們，數學還可能帶來意想不到的新問題。這些知識經過不同文明與世代累積，才成為今天熟悉的數學世界。</p><div class="history-formula">a² + b² = c²</div></div>
      <div class="fish-menu-footer"><button class="action secondary" onclick="fishShowScreen('homeScreen')">回探索首頁</button><button class="action" onclick="openLesson(0)">開始十段教學 →</button></div>`;
    }else{
      title.textContent='釣魚遊戲區';subtitle.textContent='翻開三張牌，尋找能組成直角三角形的邊長。';
      content.innerHTML='<div class="fish-mode-grid"><button class="fish-mode" onclick="openFishMenu(\'level\')"><span class="mode-icon">🤖</span><strong>玩家 v.s. 電腦</strong><small>五個難度關卡</small></button><button class="fish-mode" onclick="startFishGame(\'pvp\',1)"><span class="mode-icon">🎣</span><strong>玩家 v.s. 玩家</strong><small>單機雙人・紅藍對戰</small></button></div><div class="fish-menu-footer"><button class="action secondary" onclick="openFishMenu(\'rules\')">遊戲規則</button></div>';
    }
  }
  // Timers retain their remaining time when a custom confirmation is open.
  function fishArmTimer(g,job){
    job.started=performance.now();
    job.id=setTimeout(()=>{
      job.id=null;
      if(fishGame!==g||fishSession!==g.token||!g.timers.has(job))return;
      if(g.paused){job.remaining=0;return}
      g.timers.delete(job);job.fn();
    },job.remaining);
  }
  function fishLater(g,fn,ms){
    const job={fn,remaining:Math.max(0,ms),started:0,id:null};
    g.timers.add(job);if(!g.paused)fishArmTimer(g,job);return job;
  }
  function fishPauseTimers(g){
    if(g.paused)return;
    g.paused=true;const now=performance.now();
    for(const job of g.timers)if(job.id!==null){
      clearTimeout(job.id);job.id=null;job.remaining=Math.max(0,job.remaining-(now-job.started));
    }
    g.pausedAnimations=[];
    for(const el of g.flights)for(const animation of (el.getAnimations?.()||[])){
      if(animation.playState==='running'){animation.pause();g.pausedAnimations.push(animation)}
    }
  }
  function fishResumeTimers(g){
    if(!g.paused)return;
    g.paused=false;
    for(const animation of (g.pausedAnimations||[]))if(animation.playState==='paused')animation.play();
    g.pausedAnimations=[];
    for(const job of g.timers)if(job.id===null)fishArmTimer(g,job);
  }
  function fishCardMarkup(c){
    return '<button class="fish-card" type="button" data-card="'+c.id+'" aria-label="第 '+(c.id+1)+' 張蓋牌"><span class="fish-inner"><span class="fish-face fish-back"><span class="fish-card-corner tl">✦</span><span class="fish-card-corner br">✦</span><span class="fish-medallion"><span class="fish-symbol"><i class="fish-tail"></i><i class="fish-fin"></i><i class="fish-body"></i><i class="fish-gill"></i><i class="fish-eye"></i></span></span></span><span class="fish-face fish-front"><b class="fish-value '+(c.label.length>3?'long':'')+'">'+c.label+'</b></span></span></button>';
  }
  function startFishGame(mode,level=1){
    level=Math.min(5,Math.max(1,Number(level)||1));
    if(mode==='cpu'&&!fishLevelUnlocked(level)){
      appNotice('尚未解鎖','請先通過第 '+(level-1)+' 關，才能挑戰第 '+level+' 關。');
      return;
    }
    const groups=FISH_DECKS[fishDeckIndex%FISH_DECKS.length];
    if(!fishCheckDeck(groups)){appNotice('無法開始遊戲','牌組驗證未通過，請重新嘗試。');return}
    fishDeckIndex++;
    stopFishGame();
    const g={mode,level,token:fishSession,cards:fishDeck(Math.random,groups),turn:0,selected:[],scores:[0,0],phase:'pick',paused:false,timers:new Set(),flights:new Set(),memory:new Map(),seenTurn:0};
    fishGame=g;
    fishId('fish-mode-note').textContent=mode==='cpu'?'玩家 v.s. 電腦｜第 '+level+' 關・'+FISH_LEVELS[level-1].name:'玩家 v.s. 玩家｜單機雙人對戰';
    fishId('fish-team-0').textContent=mode==='cpu'?'紅方｜玩家':'紅方';
    fishId('fish-team-1').textContent=mode==='cpu'?'藍方｜電腦':'藍方';
    for(let i=0;i<2;i++){fishId('fish-score-'+i).textContent='0';fishId('fish-catches-'+i).innerHTML='<span class="fish-empty">尚未釣到牌</span>'}
    const board=fishId('fish-board');
    board.innerHTML=g.cards.map(c=>'<div class="fish-slot">'+fishCardMarkup(c)+'</div>').join('');
    g.els=[...board.querySelectorAll('.fish-card')];
    g.els.forEach((el,i)=>el.addEventListener('click',()=>fishFlip(g,i,false)));
    fishShowScreen('fishGameScreen');fishBeginTurn(g);
  }
  function fishTeam(g,i){return g.mode==='cpu'?(i===0?'紅方・玩家':'藍方・電腦'):(i===0?'紅方':'藍方')}
  function fishMessage(g,msg){
    const turn=fishId('fish-turn');turn.textContent=g.phase==='over'?'遊戲結束':fishTeam(g,g.turn)+' 的回合';
    turn.style.color=g.turn===0?'#ff8096':'#6cb9ff';
    fishId('fish-feedback').textContent=msg;
  }
  function fishRefresh(g){
    const cpu=g.mode==='cpu'&&g.turn===1;
    g.els.forEach((el,i)=>{const c=g.cards[i];el.disabled=g.phase!=='pick'||cpu||c.flipped||c.taken;el.classList.toggle('flipped',c.flipped);el.classList.toggle('captured',c.taken);el.setAttribute('aria-label',c.taken?'已收走的牌':c.flipped?'已翻開：'+c.label:'第 '+(i+1)+' 張蓋牌');if(c.taken)el.setAttribute('aria-hidden','true');else el.removeAttribute('aria-hidden')});
    fishId('fish-remaining').textContent='剩餘 '+g.cards.filter(c=>!c.taken).length+' 張牌';
    for(let i=0;i<2;i++){fishId('fish-score-'+i).textContent=String(g.scores[i]);fishId('fish-rack-'+i).classList.toggle('active',i===g.turn&&g.phase!=='over')}
    [...fishId('fish-pips').children].forEach((el,i)=>el.classList.toggle('on',i<g.selected.length));
  }
  function fishBeginTurn(g){
    g.phase='pick';g.selected=[];g.seenTurn++;
    fishRefresh(g);
    const cpu=g.mode==='cpu'&&g.turn===1;
    fishMessage(g,cpu?'電腦正在回想已翻過的牌⋯':'請翻開三張牌。找出 a² + b² = c² 的組合。');
    if(cpu)fishLater(g,()=>fishCpuMove(g),800);
  }
  function fishRemember(g,i){
    if(g.mode!=='cpu')return;
    const cfg=FISH_LEVELS[g.level-1];
    if(g.memory.has(i))g.memory.delete(i);
    g.memory.set(i,g.cards[i].sq);
    // Remember only actually revealed cards; weaker opponents occasionally forget.
    if(cfg.forget&&Math.random()<cfg.forget&&g.memory.size>1){
      const old=[...g.memory.keys()].filter(k=>k!==i);g.memory.delete(old[Math.floor(Math.random()*old.length)]);
    }
    while(g.memory.size>cfg.capacity)g.memory.delete(g.memory.keys().next().value);
  }
  function fishFlip(g,i,byCpu){
    if(fishGame!==g||g.paused||g.phase!=='pick'||g.selected.length>=3||g.cards[i]?.taken||g.cards[i]?.flipped||!g.cards[i])return false;
    const cpuTurn=g.mode==='cpu'&&g.turn===1;
    if(cpuTurn!==!!byCpu)return false;
    const card=g.cards[i];card.flipped=true;g.selected.push(i);fishRemember(g,i);
    if(g.selected.length===3){g.phase='resolve';fishRefresh(g);fishMessage(g,'正在判斷三個邊長⋯');fishLater(g,()=>fishResolve(g),400)}
    else{fishRefresh(g);fishMessage(g,(cpuTurn?'電腦已翻開 ':'已翻開 ')+g.selected.length+' / 3 張牌。');if(cpuTurn)fishLater(g,()=>fishCpuMove(g),650)}
    return true;
  }
  // Pure CPU planning: only IDs, public removed/selected flags and remembered values.
  // The actual value of an unrevealed unknown card is never consulted.
  function fishChooseCpu(available,selected,memory,cfg,rng=Math.random){
    const random=a=>a[Math.floor(rng()*a.length)];
    const unknown=available.filter(i=>!memory.has(i));
    if(!available.length)return null;
    if(rng()>=cfg.use)return random(available);
    const known=available.filter(i=>memory.has(i));
    const all=[...selected,...known];
    const plans=[];
    for(let a=0;a<all.length;a++)for(let b=a+1;b<all.length;b++)for(let c=b+1;c<all.length;c++){
      const triple=[all[a],all[b],all[c]];
      if(selected.every(i=>triple.includes(i))&&triple.every(i=>memory.has(i))&&fishValid(triple.map(i=>memory.get(i))))plans.push(triple.filter(i=>!selected.includes(i)));
    }
    if(plans.length)return random(random(plans));
    if(selected.length===1){
      const v=memory.get(selected[0]);
      if(v!==undefined&&known.length&&unknown.length){
      // A known second value gives the computer a chance to discover a matching third.
      return rng()<.55?random(known):random(unknown);
      }
    }
    if(unknown.length)return random(unknown);
    return random(available);
  }
  function fishCpuMove(g){
    if(fishGame!==g||g.paused||g.phase!=='pick'||g.turn!==1||g.mode!=='cpu')return;
    const available=g.cards.filter(c=>!c.taken&&!c.flipped).map(c=>c.id);
    const map=new Map(g.memory);
    // The face-up values in this same turn are visible even if old memories were forgotten.
    g.selected.forEach(i=>map.set(i,g.cards[i].sq));
    const i=fishChooseCpu(available,g.selected,map,FISH_LEVELS[g.level-1]);
    if(i!==null)fishFlip(g,i,true);
  }
  function fishResolve(g){
    const cards=g.selected.map(i=>g.cards[i]);const good=fishValid(cards);
    for(const c of cards)g.els[c.id].classList.add(good?'match':'miss');
    if(good){
      fishMessage(g,'成功釣魚！ '+fishFormula(cards)+'　獲得 1 分。');
      fishLater(g,()=>fishCollect(g,cards),650);
    }else{
      fishMessage(g,'未配對：'+fishFormula(cards));
      fishLater(g,()=>{for(const c of cards){c.flipped=false;g.els[c.id].classList.remove('miss')}fishRefresh(g);fishLater(g,()=>fishEndTurn(g),400)},2000);
    }
  }
  function fishCollect(g,cards){
  const rack=fishId('fish-catches-'+g.turn);rack.querySelector('.fish-empty')?.remove();
  const ordered=cards.slice().sort((a,b)=>a.sq-b.sq);
  const group=document.createElement('div');group.className='fish-catch pending';
  group.innerHTML='<div class="fish-mini-row">'+ordered.map(c=>'<span class="fish-mini">'+c.label+'</span>').join('')+'</div><div class="fish-mini-formula">'+fishFormula(cards)+'</div>';
  rack.appendChild(group);rack.scrollLeft=rack.scrollWidth;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets=[...group.querySelectorAll('.fish-mini')];
  const duration=reduced?0:720;
  if(!reduced)ordered.forEach((c,i)=>{
    const from=g.els[c.id].getBoundingClientRect(),to=targets[i].getBoundingClientRect();
    if(!from.width||!to.width)return;
    const clone=document.createElement('div');clone.className='fish-fly';clone.style.cssText='left:'+from.left+'px;top:'+from.top+'px;width:'+from.width+'px;height:'+from.height+'px;font-size:'+Math.max(10,from.width*.32)+'px';
    clone.textContent=c.label;document.body.appendChild(clone);g.flights.add(clone);
    if(clone.animate){clone.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+(to.left-from.left)+'px,'+(to.top-from.top)+'px) scale('+(to.width/from.width)+','+(to.height/from.height)+')',opacity:1}],{duration:duration-120+i*50,easing:'cubic-bezier(.2,.75,.25,1)',fill:'forwards'})}
  });
  cards.forEach(c=>{c.taken=true;c.flipped=false;g.memory.delete(c.id);g.els[c.id].classList.remove('match')});
  fishRefresh(g);
  fishLater(g,()=>{g.flights.forEach(el=>el.remove());g.flights.clear();group.classList.remove('pending');g.scores[g.turn]++;fishRefresh(g);fishLater(g,()=>fishEndTurn(g),350)},duration);
  }
  function fishEndTurn(g){
  if(g.cards.every(c=>c.taken)){fishFinish(g);return}
  g.turn=1-g.turn;fishBeginTurn(g);
  }
  function fishFinish(g){
  g.phase='over';g.selected=[];fishRefresh(g);fishMessage(g,'45 張牌全部成功收走，共 15 分！');
  const winner=g.scores[0]>g.scores[1]?0:1;
  const playerPassed=g.mode==='cpu'&&winner===0;
  fishId('fish-result-title').textContent=playerPassed?'⭐ 第 '+g.level+' 關通關！':fishTeam(g,winner)+' 獲勝！';
  fishId('fish-result-score').textContent=fishTeam(g,0)+' '+g.scores[0]+' 分　｜　'+fishTeam(g,1)+' '+g.scores[1]+' 分';
  let note='15 組畢氏定理配對全部完成。';
  if(playerPassed){
    fishMarkLevelComplete(g.level);
    note=g.level<5?'⭐ 恭喜通過第 '+g.level+' 關！第 '+(g.level+1)+' 關已解鎖。':'⭐ 恭喜完成全部五關！你已成為畢氏定理釣魚大師！';
  }else if(g.mode==='cpu'){
    note='本關尚未通過，再試一次即可繼續挑戰。擊敗電腦後就能解鎖下一關！';
  }
  fishId('fish-result-note').textContent=note;
  fishId('fish-result').hidden=false;
  }
  function leaveFishGame(){
  if(!fishGame)return;
  if(fishGame.phase==='over'){openFishMenu('mode');return}
  openAppDialog({title:'確定離開這局遊戲？',message:'離開後，本局的翻牌記錄與得分將不會保留。',icon:'↩',actions:[
    {label:'繼續遊戲'},
    {label:'回主畫面',kind:'danger',run:()=>{stopFishGame();fishShowScreen('homeScreen')}},
    {label:'返回選單',kind:'primary',run:()=>openFishMenu('mode')}
  ]});
  }
  function restartFishGame(force=false){
    if(!fishGame)return;const {mode,level,phase}=fishGame;
    if(force===true||phase==='over'){startFishGame(mode,level);return}
    openAppDialog({title:'確定重新開始？',message:'目前的分數及翻牌進度將清除，重新洗牌後開始新的一局。',icon:'⟳',actions:[
      {label:'繼續遊戲'},
      {label:'重新開始',kind:'danger',run:()=>startFishGame(mode,level)}
    ]});
  }


  const aiLessonPrompts = [
    ["什麼是直角三角形？", "銳角、直角和鈍角要怎麼分辨？", "生活中有哪些直角三角形的例子？"],
    ["怎麼找到直角三角形的兩股和斜邊？", "為什麼斜邊一定在直角的對面？", "如果三角形轉個方向，還能找到斜邊嗎？"],
    ["為什麼斜邊一定是最長的邊？", "什麼是大角對大邊、小角對小邊？", "可以用生活中的例子解釋嗎？"],
    ["畢氏定理的公式代表什麼意思？", "為什麼兩股的平方和會等於斜邊平方？", "可以用正方形面積再解釋一次嗎？"],
    ["什麼是特殊直角三角形？", "3、4、5 為什麼符合畢氏定理？", "根號 2 和根號 3 是怎麼出現的？"],
    ["為什麼數學定理需要被證明？", "圖形中的拼合方式如何說明畢氏定理？", "可以一步一步帶我看證明過程嗎？"],
    ["兩點距離公式和畢氏定理有什麼關係？", "座標差為什麼要平方？", "如何用座標求出兩點之間的距離？"]
  ];
  const aiChallengePrompts = [
    ["請給我一題長方形對角線的基礎練習。", "這題應該先找出哪一個直角三角形？", "可以提示我如何代入畢氏定理嗎？"],
    ["請給我一題正三角形高與面積的綜合題。", "如何利用高把正三角形分成直角三角形？", "可以提示我接下來的計算步驟嗎？"],
    ["請給我一題非等腰梯形面積的進階挑戰。", "如何從梯形中找出可以使用畢氏定理的直角三角形？", "可以幫我檢查多步驟的解題思路嗎？"]
  ];
  const aiChallengeLevels = [
    {name:"初級挑戰", className:"", note:"第八段｜基礎應用"},
    {name:"中級挑戰", className:"level-mid", note:"第九段｜綜合應用"},
    {name:"高級挑戰", className:"level-hard", note:"第十段｜進階推理"}
  ];
  let aiConversation = [];
  let aiConversationLesson = -1;
  let aiIsBusy = false;
  let aiAbortController = null;
  let aiRequestId = 0;
  let aiTypingQueue = [];
  let aiTypingTimer = null;
  let aiTypingTarget = null;
  let aiTypingActive = false;
  let aiTypingResolvers = [];

  function resetAIConversationForLesson(){
    if(aiAbortController) aiAbortController.abort();
    aiAbortController = null;
    aiRequestId++;
    aiIsBusy = false;
    aiConversation = [];
    aiTypingQueue = [];
    aiTypingTarget = null;
    aiTypingActive = false;
    if(aiTypingTimer) clearTimeout(aiTypingTimer);
    aiTypingTimer = null;
    aiTypingResolvers.splice(0).forEach(resolve=>resolve());
    aiConversationLesson = current;
  }

  function escapeAIHTML(value){
    return String(value).replace(/[&<>"']/g, ch => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[ch]));
  }

  function renderAIAssistant(){
    const body=document.getElementById('aiAssistantBody');
    if(!body) return;

    if(aiConversationLesson !== current){
      resetAIConversationForLesson();
      body.dataset.initialized = 'false';
    }

    const lesson=lessons[current];
    const title=lesson ? lesson.title : '目前教學單元';
    document.getElementById('aiAssistantSubtitle').textContent=`目前學習：第 ${current+1} 段｜${title}`;

    if(body.dataset.initialized === 'true') return;

    let prompts, intro, extra='';
    if(current<7){
      prompts=aiLessonPrompts[current];
      intro=`嗨！你正在學習「${title}」。如果有不懂的地方，可以先從下面這些問題開始。`;
      extra='<div class="ai-assistant-section-label">你可能想了解</div>';
    }else{
      const level=aiChallengeLevels[current-7];
      prompts=aiChallengePrompts[current-7];
      intro=`這一段是${level.name}。你可以從本段的挑戰題開始，遇到困難時也能請小老師給你提示。`;
      extra=`<div class="ai-assistant-challenge-head"><div class="ai-assistant-level ${level.className}">✦ ${level.name}</div><div class="ai-assistant-section-label">挑戰時可以這樣請教</div></div>`;
    }

    body.innerHTML=`
      <div class="ai-assistant-chat-content" id="aiAssistantChatContent">
        <div class="ai-assistant-greeting">${escapeAIHTML(intro)}</div>
        ${extra}
        <div class="ai-assistant-suggestions" id="aiAssistantSuggestions">
          ${prompts.map(q=>`<button class="ai-assistant-suggestion" type="button" data-ai-question="${escapeAIHTML(q)}">${escapeAIHTML(q)}</button>`).join('')}
        </div>
        <div class="ai-assistant-messages" id="aiAssistantMessages" aria-live="polite"></div>
      </div>
      <form class="ai-assistant-input-area" id="aiAssistantForm">
        <input class="ai-assistant-input" id="aiAssistantInput" type="text" maxlength="1000" placeholder="輸入你想問的問題……" autocomplete="off">
        <button class="ai-assistant-send" id="aiAssistantSend" type="submit">送出</button>
      </form>
      <p class="ai-assistant-status" id="aiAssistantStatus" role="status"></p>
    `;

    const suggestions=document.getElementById('aiAssistantSuggestions');
    suggestions.addEventListener('click', event=>{
      const button=event.target.closest('[data-ai-question]');
      if(button && !aiIsBusy) sendAIMessage(button.dataset.aiQuestion);
    });

    document.getElementById('aiAssistantForm').addEventListener('submit', event=>{
      event.preventDefault();
      const input=document.getElementById('aiAssistantInput');
      const question=input.value.trim();
      if(!question || aiIsBusy) return;
      input.value='';
      sendAIMessage(question);
    });

    body.dataset.initialized='true';
  }

  function addAIChatBubble(role, text=''){
    const messages=document.getElementById('aiAssistantMessages');
    const row=document.createElement('div');
    row.className=`ai-chat-row ${role==='user'?'user':'assistant'}`;

    if(role!=='user'){
      const avatar=document.createElement('div');
      avatar.className='ai-chat-avatar';
      avatar.textContent='🤖';
      row.appendChild(avatar);
    }

    const bubble=document.createElement('div');
    bubble.className='ai-chat-bubble';

    if(role==='user'){
      bubble.textContent=text;
    }else{
      const thinking=document.createElement('span');
      thinking.className='ai-chat-thinking';
      thinking.textContent='正在思考';
      bubble.appendChild(thinking);

      const content=document.createElement('div');
      content.className='ai-chat-text';
      bubble.appendChild(content);
      row._thinking=thinking;
      row._content=content;
    }

    row.appendChild(bubble);
    messages.appendChild(row);
    scrollAIChatToBottom();
    return row;
  }

  function scrollAIChatToBottom(){
    const chat=document.getElementById('aiAssistantChatContent');
    if(chat) chat.scrollTop=chat.scrollHeight;
  }

  function enqueueAIText(text, target){
    if(!text) return;
    if(aiTypingTarget !== target){
      aiTypingQueue=[];
      aiTypingTarget=target;
    }
    aiTypingQueue.push(...Array.from(text));
    if(!aiTypingActive) typeNextAICharacter();
  }

  function typeNextAICharacter(){
    if(!aiTypingQueue.length){
      aiTypingActive=false;
      aiTypingTimer=null;
      aiTypingResolvers.splice(0).forEach(resolve=>resolve());
      return;
    }
    aiTypingActive=true;
    const character=aiTypingQueue.shift();
    if(aiTypingTarget) aiTypingTarget.textContent += character;
    scrollAIChatToBottom();
    const delay=aiTypingQueue.length>70?3:aiTypingQueue.length>25?7:15;
    aiTypingTimer=setTimeout(typeNextAICharacter,delay);
  }

  function waitForAITyping(){
    if(!aiTypingActive && aiTypingQueue.length===0) return Promise.resolve();
    return new Promise(resolve=>aiTypingResolvers.push(resolve));
  }

  function setAIBusy(busy, requestId){
    if(requestId !== aiRequestId) return;
    aiIsBusy=busy;
    const input=document.getElementById('aiAssistantInput');
    const button=document.getElementById('aiAssistantSend');
    const status=document.getElementById('aiAssistantStatus');
    if(input) input.disabled=busy;
    if(button){
      button.disabled=busy;
      button.textContent=busy?'回答中…':'送出';
    }
    if(status) status.textContent=busy?'小老師正在整理解說，請稍等一下……':'';
  }

  async function readAIEventStream(response, contentElement, requestId){
    const reader=response.body.getReader();
    const decoder=new TextDecoder();
    let buffer='';
    let fullText='';
    let streamError=null;

    function processFrame(frame){
      let eventName='message';
      const dataLines=[];
      for(const line of frame.split(/\r?\n/)){
        if(line.startsWith('event:')) eventName=line.slice(6).trim();
        else if(line.startsWith('data:')) dataLines.push(line.slice(5).trim());
      }
      if(!dataLines.length) return;
      let payload={};
      try{payload=JSON.parse(dataLines.join('\n'));}catch(_){return;}

      if(eventName==='chunk' && typeof payload.text==='string'){
        fullText+=payload.text;
        enqueueAIText(payload.text,contentElement);
      }else if(eventName==='error'){
        streamError=new Error(payload.message || 'AI 暫時無法回應，請稍後再試。');
      }
    }

    while(true){
      const {value,done}=await reader.read();
      if(requestId!==aiRequestId) throw new DOMException('已切換教學段落','AbortError');
      if(done) break;
      buffer+=decoder.decode(value,{stream:true});
      let boundary;
      while((boundary=buffer.indexOf('\n\n'))!==-1){
        const frame=buffer.slice(0,boundary);
        buffer=buffer.slice(boundary+2);
        processFrame(frame);
        if(streamError) throw streamError;
      }
    }

    buffer+=decoder.decode();
    if(buffer.trim()) processFrame(buffer);
    if(streamError) throw streamError;
    await waitForAITyping();
    return fullText;
  }

  async function sendAIMessage(question){
    if(aiIsBusy || !question || aiConversationLesson!==current) return;

    const requestId=++aiRequestId;
    const previousHistory=aiConversation.slice(-10).map(item=>({role:item.role,text:item.text}));
    aiConversation.push({role:'user',text:question});

    document.getElementById('aiAssistantSuggestions')?.remove();
    addAIChatBubble('user',question);
    const assistantRow=addAIChatBubble('model');
    const thinking=assistantRow._thinking;
    const content=assistantRow._content;

    aiAbortController=new AbortController();
    setAIBusy(true,requestId);

    try{
      const response=await fetch('api/generate',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          lessonIndex:current,
          message:question,
          history:previousHistory
        }),
        signal:aiAbortController.signal
      });

      if(!response.ok){
        let errorMessage='AI 服務目前無法使用，請稍後再試。';
        try{
          const data=await response.json();
          if(data && data.error) errorMessage=data.error;
        }catch(_){}
        throw new Error(errorMessage);
      }

      if(!response.body) throw new Error('瀏覽器無法接收串流回覆，請更新瀏覽器後再試。');

      if(thinking) thinking.remove();
      content.classList.add('streaming');
      const answer=await readAIEventStream(response,content,requestId);
      content.classList.remove('streaming');

      if(requestId===aiRequestId){
        if(answer.trim()) aiConversation.push({role:'model',text:answer});
        else content.textContent='這次沒有收到文字回覆，請再試一次。';
      }
    }catch(error){
      content.classList.remove('streaming');
      if(error.name==='AbortError') return;
      if(thinking && thinking.isConnected) thinking.remove();
      if(!content.textContent.trim()) content.textContent='抱歉，剛才連線沒有成功。';
      const errorNote=document.createElement('div');
      errorNote.className='ai-assistant-error';
      errorNote.textContent=error.message || '請檢查網路連線或稍後再試。';
      assistantRow.querySelector('.ai-chat-bubble')?.appendChild(errorNote);
      aiConversation=aiConversation.filter((item,index)=>!(index===aiConversation.length-1 && item.role==='user' && item.text===question));
    }finally{
      if(requestId===aiRequestId){
        await waitForAITyping();
        setAIBusy(false,requestId);
        aiAbortController=null;
        const input=document.getElementById('aiAssistantInput');
        if(input) input.focus();
      }
    }
  }

  function toggleAIAssistant(open){
    const panel=document.getElementById('aiAssistantPanel');
    const backdrop=document.getElementById('aiAssistantBackdrop');
    const launcher=document.getElementById('aiAssistantLauncher');
    if(!panel||!backdrop||!launcher) return;
    const shouldOpen=typeof open==='boolean'?open:!panel.classList.contains('open');
    panel.classList.toggle('open',shouldOpen);
    backdrop.classList.toggle('open',shouldOpen);
    launcher.setAttribute('aria-expanded',String(shouldOpen));
    if(shouldOpen) renderAIAssistant();
  }

  function openLesson(index){fishShowScreen('lessonScreen');renderLesson(index);window.scrollTo({top:0,behavior:'instant'})}
  function goHome(){toggleAIAssistant(false);clearTeachingAnimation();document.getElementById('lessonScreen').classList.remove('active');document.getElementById('homeScreen').classList.add('active');document.body.classList.add('home-active');window.scrollTo({top:0,behavior:'smooth'})}
  function showComingSoon(name){appNotice('敬請期待',name+'目前尚在規劃中。')}
  function changeSection(delta){if(current+delta>=lessons.length){goHome();return}renderLesson(current+delta);window.scrollTo({top:0,behavior:'smooth'})}
  function renderList(){document.getElementById('sectionList').innerHTML=lessons.map((l,i)=>`<button class="section-link ${i===current?'active':''}" onclick="renderLesson(${i})"><span class="num">${i+1}</span>${l.title}</button>`).join('')}
  function renderLesson(index){
    clearTeachingAnimation();
    current=Math.max(0,Math.min(lessons.length-1,index));
    const l=lessons[current];
    document.getElementById('lessonContent').innerHTML=`<div class="kicker">SECTION ${String(current+1).padStart(2,'0')}　｜　基礎概念</div><h2>${l.title}</h2>${l.body}`;
    drawAngleAnnotations();
    if(current===5)initTeachingAnimation("proof");
    if(current===6)initTeachingAnimation("dist");
    if(current>=7)initWorkedExample();
    document.getElementById('progressText').textContent=`第 ${current+1} / ${lessons.length} 段`;
    document.getElementById('progressBar').style.width=`${(current+1)/lessons.length*100}%`;
    document.getElementById('prevBtn').disabled=current===0;
    document.getElementById('nextBtn').textContent=current===lessons.length-1?'完成十段 ✓':'下一段 →';
    renderList();
    if(document.getElementById('aiAssistantPanel')?.classList.contains('open')) renderAIAssistant();
  }
