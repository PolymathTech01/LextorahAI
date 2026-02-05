'use client';

export default function LoadingDots() {
  return (
    <div className='flex items-center gap-2.5 h-12'>
      <div
        className='w-5 h-5 rounded-full bg-[#00c950]'
        style={{
          animation: 'bounce 0.6s ease-in-out infinite',
          animationDelay: '0s',
        }}
      />
      <div
        className='w-5 h-5 rounded-full bg-[#00c950]'
        style={{
          animation: 'bounce 0.6s ease-in-out infinite',
          animationDelay: '0.2s',
        }}
      />
      <div
        className='w-5 h-5 rounded-full bg-[#00c950]'
        style={{
          animation: 'bounce 0.6s ease-in-out infinite',
          animationDelay: '0.4s',
        }}
      />
      <style jsx>{`
        @keyframes bounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-30px);
          }
        }
      `}</style>
    </div>
  );
}
