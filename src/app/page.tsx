import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-[#faf7f0] px-4 text-[#2b2b2b]">
      <main className="flex w-full max-w-[560px] flex-1 flex-col items-center justify-center gap-10 py-16 text-center">
        <div className="flex flex-col items-center gap-4">
          <p className="text-sm font-semibold tracking-wide text-[#2d5a3d]">
            LinkNest · 나의 링크나무
          </p>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
            여러 링크, 하나의 프로필,
            <br />
            하나의 공유 URL
          </h1>
          <p className="max-w-md text-base leading-7 text-[#5c5c5c]">
            SNS, 유튜브, 블로그, 포트폴리오, 강의 자료까지 흩어진 링크를 한
            페이지에 모아 하나의 주소로 공유하세요. 링크가 바뀌어도 공유 URL은
            그대로입니다.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/signup"
            className="flex min-h-11 w-full items-center justify-center rounded-full bg-[#2d5a3d] px-6 text-base font-semibold text-white transition-colors hover:bg-[#244a31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a3d] sm:w-auto"
          >
            시작하기
          </Link>
          <Link
            href="/login"
            className="flex min-h-11 w-full items-center justify-center rounded-full border border-[#2d5a3d] bg-transparent px-6 text-base font-semibold text-[#2d5a3d] transition-colors hover:bg-[#2d5a3d]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2d5a3d] sm:w-auto"
          >
            로그인
          </Link>
        </div>

        <ul className="grid w-full gap-4 text-left sm:grid-cols-3">
          {[
            { title: "한 번에 공유", desc: "개인 페이지 URL 하나만 전달하세요." },
            { title: "언제든 수정", desc: "링크를 바꿔도 같은 주소에 반영됩니다." },
            { title: "모바일 우선", desc: "어떤 기기에서도 보기 편한 카드형 화면." },
          ].map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-[#e6e0d2] bg-white px-5 py-4"
            >
              <h2 className="text-base font-semibold">{item.title}</h2>
              <p className="mt-1 text-sm leading-6 text-[#5c5c5c]">{item.desc}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
