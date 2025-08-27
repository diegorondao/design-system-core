import React from 'react';
import { Badge } from './Badge';

export default {
  title: 'Components/Badge',
  component: Badge,
};

export const Primary = () => <Badge color="primary">Padrão</Badge>;
export const Success = () => <Badge color="success">Sucesso</Badge>;
export const Danger = () => <Badge color="danger">Erro</Badge>;
export const Warning = () => <Badge color="warning">Atenção</Badge>;
