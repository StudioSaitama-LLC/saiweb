'use client';

import * as React from "react"
import dynamic from 'next/dynamic'
import { useEffect, useState } from "react";

// 3D 表示の部品（model-viewer）は、この部品を表示するページでだけ読む（ほかのページの読み込みを軽くする）。
const MODEL_VIEWER_SRC = "https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js";

function ensureModelViewerScript() {
  if (customElements.get("model-viewer")) return;
  if (document.querySelector(`script[src="${MODEL_VIEWER_SRC}"]`)) return;
  const script = document.createElement("script");
  script.type = "module";
  script.src = MODEL_VIEWER_SRC;
  document.head.appendChild(script);
}

// model-viewer の型は app/types.d.ts で宣言する。

const ModelViewerComponent = () => {
  const [mobile, setMobile] = useState(false);
  const [loading, setLoading] = useState(true);
  // 端末で「動きを減らす」を選んでいる人には、自動で回さない。
  const [still, setStill] = useState(false);

  useEffect(() => {
    ensureModelViewerScript();
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const checkMobile = () => setMobile(typeof window !== "undefined" && window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <model-viewer
      src="/suigetsu-rhino.glb"
      alt="水月の3Dモデル"
      auto-rotate={still ? undefined : true}
      shadow-intensity="1"
      rotation-per-second="40deg"
      reveal="auto"
      loading="lazy"
      camera-controls={!mobile}
      disable-pan={mobile}
      disable-zoom={mobile}
      disable-tap={mobile}
      disable-rotate={mobile}
      style={{ width: '100%', height: '100%' }}
      onLoad={() => setLoading(false)}
    />
  );
}

// クライアントサイドのみでレンダリング
const ModelViewer = dynamic(() => Promise.resolve(ModelViewerComponent), {
  ssr: false,
  loading: () => <div className="w-full h-full" aria-hidden="true" />
});

export default ModelViewer; 