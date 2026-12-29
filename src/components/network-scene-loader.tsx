'use client';

import dynamic from 'next/dynamic';

const NetworkScene = dynamic(() => import('@/components/network-scene'), {
  ssr: false,
  loading: () => <div className="scene" />,
});

export default function NetworkSceneLoader() {
  return <NetworkScene />;
}
