import React from 'react';
import { Card } from './Card';

export default {
  title: 'Components/Card',
  component: Card,
};

export const Default = () => (
  <Card>
    <h3>Card de Exemplo</h3>
    <p>Conteúdo do card usando o design system.</p>
  </Card>
);
