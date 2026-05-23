import dynamic from 'next/dynamic';

// import the existing SmartMama component from src
const SmartMama = dynamic(() => import('../src/SmartMama.jsx'), { ssr: false });

export default function Home() {
  return <SmartMama />;
}
