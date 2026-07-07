import React, { useState } from 'react'
import { Draggable } from '../UseDraggable';
import { TaskCard } from '../../components/TaskCard';
import { DragDropProvider } from '@dnd-kit/react';
import { Droppable } from '../UseDroppable';

export const DragdropConfig = () => {

    const targets=['todo','inprogress','review','done'];
    const [target,setTarget]=useState();

    const draggable=(
        <Draggable id='draggable' children={<TaskCard />}></Draggable>
    )
  return (
    <DragDropProvider 
     onDragEnd={(event)=>{
        if(event.canceled) return ;

        setTarget(event.operation.target?.id);
     }}
    >
        {!target ? draggable :null}

        {targets.map((id)=>(
            <Droppable key={id} id={id} >
                {target === id ? draggable : `Droppable ${id}`}
            </Droppable>
        ))}
    </DragDropProvider>
  )
}
