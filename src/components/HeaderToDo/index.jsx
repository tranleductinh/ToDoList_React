import React from 'react'

const HeaderToDo = ({totalToDo , totalCompleted}) => {
  return (
    <div className='shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-6 bg-[#53eafd] border-4 border-solid border-[#000] mb-6'>
        <h2 className='mb-4 text-[24px] font-[900] leading-[1.33333] text-center'>MISSION PROGRESS</h2>
        <div className='text-center mb-4'>
            <span className={`${totalCompleted/totalToDo === 1 ? 'text-[30px] font-[900] leading-[1.2] text-green-600' : 'text-[30px] font-[900] leading-[1.2]'}`}>{totalCompleted/totalToDo === 1 ? 'ALL MISSIONS COMPLETE!' : `You've completed ${totalCompleted}/${totalToDo} task`} </span>
        </div>
        <div className='border-solid border-[3px] border-[#000] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] h-8 bg-[#fff]'>
            <div className={`bg-[#05df72]  h-[100%] border-r-[3px] border-solid border-[#000] text-[14px] leading-[1.42857] justify-center font-[900] flex`} style={{width: `${((totalCompleted / totalToDo) * 100)}%`}}>
                <span className='flex items-center'>{((totalCompleted / totalToDo) * 100).toFixed(0)}%</span>
            </div>
        </div>
        <p className='mt-4 font-[700] text-[18px] leading-[1.55556] text-center'>{totalToDo - totalCompleted === 0 ? 'Ready for launch!' : `${totalToDo - totalCompleted} missions remaining}`}</p>
    </div>
  )
}

export default HeaderToDo
