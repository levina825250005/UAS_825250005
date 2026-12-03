// useRef = buat mengambil elemen HTML (kayak getElementById tapi versi React)
// useState = buat nyimpen nilai yang kalau berubah, tampilan ikut update
// useEffect = buat jalanin kode setelah komponen tampil di layar
import { useEffect, useRef, useState } from "react";

//Hook 1: useReveal 
// threshold buat melihat seberapa persen elemen harus kelihatan baru dianggap "muncul"
// 0.15 artinya 15% elemennya udah masuk layar
export function useReveal(threshold = 0.15) {
  // ref nanti dipasang ke elemen yang mau dipantau: <div ref={ref}>
  const ref = useRef(null);
  // visible = false di awal (elemen belum kelihatan)
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    // kalau elemennya belum ada, udah jangan lanjut
    if (!el) return;

    // IntersectionObserver = bawaan browser buat ngecek elemen udah masuk layar atau belum
    // jadi nggak perlu ngitung posisi scroll manual
    const observer = new IntersectionObserver(
      ([entry]) => {
        // isIntersecting = true kalau elemennya udah kelihatan di layar
        if (entry.isIntersecting) {
          setVisible(true);
          // berhenti mantau, jadi animasinya cuma jalan 1x aja
          // (nggak ngulang tiap di-scroll naik turun)
          observer.disconnect();
        }
      },
      { threshold }
    );
    // mulai mantau elemennya
    observer.observe(el);

    // cleanup untuk kalau komponen dihapus dari layar, pantauannya dimatiin
    // biar nggak numpuk dan bikin bocor memori
    return () => observer.disconnect();
  }, [threshold]); // efeknya jalan ulang cuma kalau threshold berubah

  // dikembalikan sebagai array, jadi pas dipakai bisa:
  // const [ref, visible] = useReveal();
  return [ref, visible];
}

// Hook 2: useCountUp
// target   = angka tujuan (misal 914)
// start    = true kalau animasinya boleh mulai (biasanya dari useReveal di atas)
// duration = lama animasi dalam milidetik, 1800 = 1,8 detik
export function useCountUp(target, start, duration = 1800) {
  // value = angka yang lagi ditampilin sekarang, mulai dari 0
  const [value, setValue] = useState(0);

  useEffect(() => {
    // kalau belum disuruh mulai, jangan ngapa-ngapain
    if (!start) return;

    let frame;
    // catat waktu mulai animasi
    const t0 = performance.now();

    // tick = fungsi yang dipanggil terus tiap frame (sekitar 60x per detik)
    const tick = (now) => {
      // progress = 0 sampai 1 (0 = baru mulai, 1 = selesai)
      // Math.min dipakai biar nggak lebih dari 1
      const progress = Math.min((now - t0) / duration, 1);
      // progress dikali target = angka saat ini, Math.floor buat bulatin ke bawah
      setValue(Math.floor(progress * target));
      // kalau belum selesai, minta browser panggil tick lagi di frame berikutnya
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    // mulai putaran pertama
    frame = requestAnimationFrame(tick);

    // cleanup buat batalin animasi kalau komponennya keburu hilang
    return () => cancelAnimationFrame(frame);
  }, [target, start, duration]);

  return value;
}