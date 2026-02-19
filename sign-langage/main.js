/* ========================================
    名前を作ってみる機能
    ======================================== */

// 文字と画像ファイル名を1対1で対応
const charToImageMap = {
    'あ': '1.jpeg', 'い': '2.jpeg', 'う': '3.jpeg', 'え': '4.jpeg', 'お': '5.jpeg',
    'か': '6.jpeg', 'き': '7.jpeg', 'く': '8.jpeg', 'け': '9.jpeg', 'こ': '10.jpeg',
    'さ': '11.jpeg', 'し': '12.jpeg', 'す': '13.jpeg', 'せ': '14.jpeg', 'そ': '15.jpeg',
    'た': '16.jpeg', 'ち': '17.jpeg', 'つ': '18.jpeg', 'て': '19.jpeg', 'と': '20.jpeg',
    'な': '21.jpeg', 'に': '22.jpeg', 'ぬ': '23.jpeg', 'ね': '24.jpeg', 'の': '25.jpeg',
    'は': '26.jpeg', 'ひ': '27.jpeg', 'ふ': '28.jpeg', 'へ': '29.jpeg', 'ほ': '30.jpeg',
    'ま': '31.jpeg', 'み': '32.jpeg', 'む': '33.jpeg', 'め': '34.jpeg', 'も': '35.jpeg',
    'や': '36.jpeg', 'ゆ': '37.jpeg', 'よ': '38.jpeg',
    'ら': '39.jpeg', 'り': '40.jpeg', 'る': '41.jpeg', 'れ': '42.jpeg', 'ろ': '43.jpeg',
    'わ': '44.jpeg', 'を': '45.jpeg', 'ん': '46.jpeg',
    // 濁音・半濁音・小文字
    'ー': '47.jpeg', '゜': '48.jpeg', '゛': '49.jpeg', 'っ': '50.jpeg'
};

// 『元のひらがな ＋ 記号』に分解
const smallKanaSet = new Set(['ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'ゃ', 'ゅ', 'ょ', 'ゎ', 'ゕ', 'ゖ']);

const dakutenBaseMap = {
    'が': 'か', 'ぎ': 'き', 'ぐ': 'く', 'げ': 'け', 'ご': 'こ',
    'ざ': 'さ', 'じ': 'し', 'ず': 'す', 'ぜ': 'せ', 'ぞ': 'そ',
    'だ': 'た', 'ぢ': 'ち', 'づ': 'つ', 'で': 'て', 'ど': 'と',
    'ば': 'は', 'び': 'ひ', 'ぶ': 'ふ', 'べ': 'へ', 'ぼ': 'ほ',
    'ゔ': 'う'
};

const handakutenBaseMap = {
    'ぱ': 'は', 'ぴ': 'ひ', 'ぷ': 'ふ', 'ぺ': 'へ', 'ぽ': 'ほ'
};

/**
 *  文字列を1文字ずつ分解して、対応する画像を表示する
 *  @param {string} inputText - 入力された文字列
 */
function displayFingerCharacters(inputText) {
    const resultContainer = document.getElementById('result-container');
    
    // 結果エリアをクリア
    resultContainer.innerHTML = '';
    
    // 入力が空の場合は何も表示しない
    if (!inputText || inputText.trim() === '') {
        return;
    }
    
    // 文字列を1文字ずつ処理
    const characters = inputText.split('');

    const smallKanaToBaseMap = {
        'ゃ': 'や', 'ゅ': 'ゆ', 'ょ': 'よ',
        'ぁ': 'あ', 'ぃ': 'い', 'ぅ': 'う', 'ぇ': 'え', 'ぉ': 'お'
    };
    
    const appendImage = (imageFile, altText) => {
        const img = document.createElement('img');
        img.src = `images/${imageFile}`;
        img.alt = altText;
        img.className = 'result-image';
        resultContainer.appendChild(img);
    };

    for (let index = 0; index < characters.length; index += 1) {
        const char = characters[index];

        // 空白文字はスキップ
        if (char === ' ' || char === '　') {
            continue;
        }

        if (char === 'っ') {
            const imageFile = charToImageMap[char];
            if (imageFile) {
                appendImage(imageFile, char);
                continue;
            }
        }

        //小文字の分解　っ以外
        if (smallKanaSet.has(char)) {
            const baseChar = smallKanaToBaseMap[char];
            if (baseChar) {
                const baseImage = charToImageMap[baseChar];
                if (baseImage) {
                    appendImage(baseImage, baseChar);
                }
            }
            appendImage('51-2.png', char);
            continue;
        }

        if (dakutenBaseMap[char]) {
            const baseChar = dakutenBaseMap[char];
            const baseImage = charToImageMap[baseChar];
            if (baseImage) {
                appendImage(baseImage, baseChar);
                appendImage('49.jpeg', '濁点');
                continue;
            }
        }

        if (handakutenBaseMap[char]) {
            const baseChar = handakutenBaseMap[char];
            const baseImage = charToImageMap[baseChar];
            if (baseImage) {
                appendImage(baseImage, baseChar);
                appendImage('48.jpeg', '半濁点');
                continue;
            }
        }

        const imageFile = charToImageMap[char];
        if (imageFile) {
            appendImage(imageFile, char);
            continue;
        }

        // マッピングにない文字の場合は文字を表示
        const span = document.createElement('span');
        span.textContent = char;
        span.style.fontSize = '48px';
        span.style.color = '#999';
        resultContainer.appendChild(span);
    }
}

/**
 *  名前入力欄のイベントリスナーを設定
 */
function setupNameInput() {
    const nameInput = document.getElementById('name-input');
    
    if (nameInput) {
        // 入力時にリアルタイムで更新
        nameInput.addEventListener('input', function() {
            const inputValue = this.value;
            displayFingerCharacters(inputValue);
        });
        
        // フォーカスアウト時にも更新（念のため）
        nameInput.addEventListener('blur', function() {
            const inputValue = this.value;
            displayFingerCharacters(inputValue);
        });
    }
}

/* ========================================
   ずかんページ：指文字一覧を表示
   ======================================== */

//    由来、動きの説明
const dictionaryDescriptions = {
    'あ': { title: '由来', text: 'アルファベットのa' },
    'い': { title: '由来', text: 'アルファベットのi' },
    'う': { title: '由来', text: 'アルファベットのu' },
    'え': { title: '由来', text: 'アルファベットのe' },
    'お': { title: '由来', text: 'アルファベットのo' },
    'か': { title: '由来', text: 'アルファベットのk' },
    'き': { title: '由来', text: 'きつねを表す' },
    'く': { title: '由来', text: '手話の数字の９' },
    'け': { title: '由来', text: '髪の毛が立っている様子' },
    'こ': { title: '由来', text: 'カタカナのコ' },
    'さ': { title: '由来', text: 'アルファベットのS' },
    'し': { title: '由来', text: 'カタカナのシの形' },
    'す': { title: '由来', text: 'カタカナのスの形' },
    'せ': { title: '由来', text: '背筋が伸びた様子' },
    'そ': { title: '由来', text: 'それ！と指さしをする形' },
    'た': { title: '動き', text: 'いいね！のジェスチャーのように' },
    'ち': { title: '動き', text: '小指だけ立てる' },
    'つ': { title: '動き', text: '小指と薬指だけ立てる' },
    'て': { title: '由来', text: '手を表す' },
    'と': { title: '動き', text: '人差し指と中指を立てて、手の平が自分側' },
    'な': { title: '由来', text: 'アルファベットのn' },
    'に': { title: '由来', text: 'カタカナの二' },
    'ぬ': { title: '由来', text: '鍵の形で、"盗む"の手話' },
    'ね': { title: '由来', text: '木の根っこ' },
    'の': { title: '由来', text: 'カタカナのノを空中に書く' },
    'は': { title: '由来', text: 'はさみを表す' },
    'ひ': { title: '由来', text: '数字の１つ' },
    'ふ': { title: '由来', text: 'カタカナのフの形' },
    'へ': { title: '由来', text: 'カタカナのへの形' },
    'ほ': { title: '由来', text: '船の帆が膨らむ様子' },
    'ま': { title: '由来', text: 'アルファベットのM' },
    'み': { title: '由来', text: 'カタカナのミ' },
    'む': { title: '由来', text: '手話の数字の６' },
    'め': { title: '由来', text: '目を表す' },
    'も': { title: '動き', text: '親指と人差し指をくっつける' },
    'や': { title: '由来', text: 'アルファベットのY' },
    'ゆ': { title: '由来', text: '湯気を表す' },
    'よ': { title: '由来', text: '手話の数字の４' },
    'ら': { title: '由来', text: 'アルファベットのr' },
    'り': { title: '由来', text: 'カタカナのリ' },
    'る': { title: '由来', text: 'カタカナのル' },
    'れ': { title: '由来', text: 'カタカナのレ' },
    'ろ': { title: '由来', text: 'カタカナのロ' },
    'わ': { title: '由来', text: 'アルファベットのW' },
    'を': { title: '動き', text: '指文字の"お"を自分のほうに引く' },
    'ん': { title: '由来', text: 'カタカナのン' },
    'ー': { title: '動き', text: '縦、または横棒を書く' },
    '゜': { title: '動き', text: '手首から上にあげる' },
    '゛': { title: '動き', text: '利き手の方向にスライドする' },
    'っ': { title: '動き', text: '自分のほうに引く' }
};

/**
 * ずかんページに指文字一覧を表示する
 */
function displayDictionary() {
    const dictionaryContainer = document.getElementById('dictionary');
    
    if (!dictionaryContainer) {
        return;
    }
    
    const gojuonRows = [
        ['あ', 'い', 'う', 'え', 'お'],
        ['か', 'き', 'く', 'け', 'こ'],
        ['さ', 'し', 'す', 'せ', 'そ'],
        ['た', 'ち', 'つ', 'て', 'と'],
        ['な', 'に', 'ぬ', 'ね', 'の'],
        ['は', 'ひ', 'ふ', 'へ', 'ほ'],
        ['ま', 'み', 'む', 'め', 'も'],
        ['や', 'ゆ', 'よ'],
        ['ら', 'り', 'る', 'れ', 'ろ'],
        ['わ', 'を', 'ん'],
        ['ー', '゜', '゛', 'っ']
    ];
    
    gojuonRows.forEach((rowChars) => {
        const row = document.createElement('div');
        const rowClass = rowChars.length === 3
            ? 'dictionary-row three'
            : rowChars.length === 4
                ? 'dictionary-row four'
                : 'dictionary-row five';
        row.className = rowClass;
        
        rowChars.forEach((char) => {
            const isSmallSymbol = char === 'っ';
            const imageFile = isSmallSymbol ? '51-2.png' : charToImageMap[char];
            const displayLabel = isSmallSymbol ? '小文字' : char;
            
            const item = document.createElement('div');
            item.className = 'dictionary-item';
            
            const img = document.createElement('img');
            img.src = `images/${imageFile}`;
            img.alt = displayLabel;
            
            const charSpan = document.createElement('div');
            charSpan.className = 'char';
            charSpan.textContent = displayLabel;

            const balloon = document.createElement('div');
            balloon.className = 'dictionary-balloon';
            const description = dictionaryDescriptions[char];
            if (description) {
                balloon.innerHTML = `<strong>${description.title}</strong><br>${description.text}`;
            }
            
            item.appendChild(img);
            item.appendChild(charSpan);
            item.appendChild(balloon);
            row.appendChild(item);
        });
        
        dictionaryContainer.appendChild(row);
    });
}

/* ========================================
   スクロールアニメーション（名前を作ってみるセクション）
   ======================================== */

/**
 * スクロール時に.name-makerセクションをアニメーション表示する
 */
function setupScrollAnimation() {
    const nameMakerSection = document.querySelector('.name-maker');
    
    if (!nameMakerSection) {
        return;
    }
    
    // IntersectionObserverのオプション
    const observerOptions = {
        root: null, // ビューポートを基準にする
        rootMargin: '0px',
        threshold: 0.3 // 30%表示されたタイミングで発火
    };
    
    // IntersectionObserverのコールバック
    const observerCallback = (entries) => {
        entries.forEach((entry) => {
            // 30%以上表示されたらis-activeクラスを付与
            if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
                nameMakerSection.classList.add('is-active');
                // 一度表示されたら監視を停止
                observer.unobserve(nameMakerSection);
            }
        });
    };
    
    // IntersectionObserverを作成
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // .name-makerセクションを監視開始
    observer.observe(nameMakerSection);
}

/* ========================================
   ページ読み込み時の初期化
   ======================================== */
document.addEventListener('DOMContentLoaded', function() {
    // TOPページの場合、名前入力機能を初期化
    if (document.getElementById('name-input')) {
        setupNameInput();

        displayFingerCharacters("なまえ");
    }
    
    // ずかんページの場合、一覧を表示
    if (document.getElementById('dictionary')) {
        displayDictionary();
    }
    
    // スクロールアニメーションを初期化
    setupScrollAnimation();
});
