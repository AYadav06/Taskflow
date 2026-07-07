import React from 'react'
import type { ColumnType } from '../../types/task'


interface headerProps{
  title:string,
  column:ColumnType,
  onAddTask:(column:ColumnType)=>void;
}
export const ColumnHeader = ({
    title,
    column,
    onAddTask,
}: headerProps) => {

    return (

        <section className="flex justify-between">

            <h2>{title}</h2>

            <button
                onClick={() => onAddTask(column)}
            >
                +
            </button>

        </section>

    );
};