'use client'

import Sidebar from '@/components/Sidebar'
import { mydata } from '@/utils/demo-data';
import dynamic from "next/dynamic";

const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), {
  ssr: false,
});


const page = () => {
  return (
    <div>
        <Sidebar/>

        <ForceGraph2D
  graphData={mydata}
  nodeRelSize={40}
/>
    </div>
  )
}

export default page