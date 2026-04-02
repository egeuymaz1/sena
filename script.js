const heroArea = document.getElementById("heroArea");
const heroImage = document.getElementById("heroImage");
const heroVideo = document.getElementById("heroVideo");
const pageRoot = document.querySelector(".page");

const overlayLabels = document.querySelectorAll(".image-labels .label");
const floatingLabels = document.querySelectorAll(".floating-text-grid .label");

// Kullanılacak tüm media (görsel + video) ve onlara uygun koyu arka plan renkleri
const visualSet = [
  {
    type: "image",
    src: "media/freepik_a-surreal-theatrical-woman-riding-a-horse-at-night-highly-extravagant-and-absurd-styling-the-woman-wearing-an-overly-dramatic-voluminous-haute-couture-dress-made-of-layered-tulle-silk-and_0010.png",
    bg: "#05070b",
  },
  {
    type: "image",
    src: "media/freepik_a-surreal-astronaut-riding-a-dark-horse-across-an-empty-field-on-earth-wearing-a-slightly-worn-and-realistic-space-suit-reflective-helmet-catching-harsh-flash-light-captured-midmotion-as-_0009.png",
    bg: "#040608",
  },
  {
    type: "image",
    src: "media/freepik_a-cool-woman-wearing-a-long-flowing-sheer-tulle-dress-semitransparent-fabric-soft-layered-texture-elegant-and-lightweight-dress-slightly-moving-with-the-wind-captured-midmotion-as-she-lea_0011.png",
    bg: "#050608",
  },
  {
    type: "image",
    src: "media/freepik_a-surreal-staged-scene-with-two-men-and-a-horse-sitting-together-at-a-small-table-in-the-middle-of-an-empty-vast-landscape-the-men-are-wearing-identical-extravagant-patterned-robes-oversi_0008.png",
    bg: "#060709",
  },
  {
    type: "image",
    src: "media/freepik_a-surreal-scene-where-a-woman-in-an-exaggerated-couture-tulle-dress-is-surrounded-by-multiple-animals-such-as-sheep-or-dogs-all-captured-midmotion-the-animals-slightly-blurred-and-distort_0007.png",
    bg: "#05070b",
  },
  {
    type: "image",
    src: "media/freepik_observational-shot-from-distance-vintage-sedan-parked-at-night-gas-station-several-men-standing-around-watching-silently-no-posing-uneven-yellow-lighting-subjects-partially-obscured-by-sh_0001.png",
    bg: "#040608",
  },
  {
    type: "image",
    src: "media/freepik_raw-90s-flash-photography-candid-but-stylish-shot-two-cool-men-in-a-vintage-blue-sedan-low-angle-shot-from-outside-the-car-window-at-door-level-natural-composition-all-men-with-serious-ex_0001.png",
    bg: "#050608",
  },
  {
    type: "video",
    src: "media/AI_VIDEO_01.MOV",
    bg: "#020308",
  },
  {
    type: "video",
    src: "media/AI_VIDEO_02.MOV",
    bg: "#030309",
  },
  {
    type: "video",
    src: "media/AI_Video_03.mp4",
    bg: "#020206",
  },
  {
    type: "video",
    src: "media/AI_VIDEO_04.MOV",
    bg: "#030307",
  },
];

// Her karede farklı yazılar için havuz (tek seferde eşsiz kullanılacak)
const labelTextsPool = [
  "ai visual",
  "synthetic dreams",
  "neural cinema",
  "latent light",
  "future frame",
  "machine fiction",
  "unreal stories",
  "digital myth",
  "visual engine",
  "coded vision",
  "hyper surreal",
  "night data",
  "soft glitch",
  "parallel scene",
  "cinematic ai",
];

function getRandomUniqueTexts(count) {
  const shuffled = [...labelTextsPool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function randomPositionForLabel(label, inOverlay, index, total) {
  if (inOverlay) {
    // Fotoğraf üzerindeki 4 yazı: dört kenar noktasına sabit, çakışma yok
    const edgePositions = [
      { top: 6, left: 8 }, // sol üst
      { top: 8, left: 70 }, // sağ üst
      { top: 80, left: 12 }, // sol alt
      { top: 78, left: 70 }, // sağ alt
    ];
    const pos = edgePositions[index % edgePositions.length];

    label.style.top = `${pos.top}%`;
    label.style.left = `${pos.left}%`;
    label.style.right = "auto";
    label.style.bottom = "auto";
  } else {
    // Sağ taraftaki serbest yazılar: dikeyde eşit aralıklı bantlara böl
    const bands = total || 1;
    const vStep = 60 / (bands + 1); // 60% yüksekliği paylaştır
    const baseTop = 20 + vStep * (index + 1);
    const jitter = (Math.random() - 0.5) * 6; // +/-3% küçük oynama
    const top = baseTop + jitter;

    const left = 35 + Math.random() * 35; // sağ blok içinde 35-70%

    label.style.top = `${top}%`;
    label.style.left = `${left}%`;
    label.style.right = "auto";
    label.style.bottom = "auto";
  }

  // Animasyonu çeşitlendirmek için iki class arasında rastgele seçim
  label.classList.remove("floating-1", "floating-2", "floating-3", "floating-4", "floating-5", "floating-6", "floating-7", "floating-8", "floating-9", "floating-10");
  if (Math.random() > 0.5) {
    label.classList.add("floating-1");
  } else {
    label.classList.add("floating-2");
  }
}

function updateAllLabels() {
  const total = overlayLabels.length + floatingLabels.length;
  const texts = getRandomUniqueTexts(total);

  let i = 0;
  overlayLabels.forEach((label, idx) => {
    label.textContent = texts[i++];
    randomPositionForLabel(label, true, idx, overlayLabels.length);
  });

  floatingLabels.forEach((label, idx) => {
    label.textContent = texts[i++];
    randomPositionForLabel(label, false, idx, floatingLabels.length);
  });
}

// Görselin sayfada bazen solda, bazen sağda, bazen ortada görünmesi için
const layoutClasses = ["layout-left", "layout-right", "layout-center"];

function applyRandomLayout() {
  pageRoot.classList.remove("layout-left", "layout-right", "layout-center");
  const choice = layoutClasses[Math.floor(Math.random() * layoutClasses.length)];
  pageRoot.classList.add(choice);
}

let currentIndex = 0;

function applyVisual(index) {
  const item = visualSet[index];
  if (!item) return;

  document.body.style.backgroundColor = item.bg;

  // Her karede yerleşimi (sol/sağ/orta) rastgele değiştir
  applyRandomLayout();

  // Önce her şeyi gizle / durdur
  heroImage.style.display = "none";
  heroVideo.style.display = "none";
  heroVideo.pause();

  // Sayfa düzeni sınıflarını temizle
  pageRoot.classList.remove("media-landscape", "media-portrait", "media-video");

  // Basit fade: kısa süreli opaklık azalması, sonra kaynak değişimi
  if (item.type === "image") {
    heroImage.classList.add("is-fading");
    heroImage.style.display = "block";

    setTimeout(() => {
      heroImage.onload = () => {
        const ratio = heroImage.naturalWidth && heroImage.naturalHeight
          ? heroImage.naturalWidth / heroImage.naturalHeight
          : 1;

        pageRoot.classList.remove("media-landscape", "media-portrait", "media-video");
        if (ratio >= 1.1) {
          pageRoot.classList.add("media-landscape");
        } else {
          pageRoot.classList.add("media-portrait");
        }
      };

      heroImage.src = item.src;
      heroImage.classList.remove("is-fading");
    }, 250);
  } else if (item.type === "video") {
    heroVideo.classList.add("is-fading");
    heroVideo.style.display = "block";

    setTimeout(() => {
      heroVideo.src = item.src;
      heroVideo.load();
      heroVideo.play().catch(() => {});
      heroVideo.classList.remove("is-fading");
      pageRoot.classList.add("media-video");
    }, 250);
  }

  // Her görsel değişiminde yazıları ve konumlarını da yenile
  updateAllLabels();
}

// İlk yüklemede hem arka planı hem media'yı hem de yazıları ayarlayalım.
applyVisual(currentIndex);

heroArea.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % visualSet.length;
  applyVisual(currentIndex);
});

// Alt bardaki tıklamaların ana görseli değiştirmesini istemiyoruz, bu yüzden
// sadece heroArea üzerinde dinliyoruz; footer herhangi bir etki yapmayacak.
