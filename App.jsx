import React, { useMemo } from 'react';

const Task1 = ({ numbers = [1, 2, 3, 4, 5] }) => {
  const totalSum = useMemo(() => {
    return numbers.reduce((acc, curr) => acc + curr, 0);
  }, [numbers]);

  return <div><h3>Сумма:</h3> {totalSum}</div>;
};

export default Task1;