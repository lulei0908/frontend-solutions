import React from 'react';
import { Button as AntButton } from 'antd';

export interface ReactButtonProps {
  name: string;
  onClick?: () => void;
}

export const ReactButton: React.FC<ReactButtonProps> = ({ name, onClick }) => {
  return <AntButton type="primary" onClick={onClick}>{name}</AntButton>;
};
