# Componentes do Design System

Todos os componentes devem utilizar tokens de design centralizados (`src/tokens`) para garantir consistência visual e facilidade de manutenção.

- Utilize `colors`, `spacing` e `typography` para estilização.
- Documente cada componente no Storybook.

## Componentes Disponíveis

- **Button**: Botão estilizado com variantes (`primary`, `secondary`, `danger`)
- **Input**: Campo de texto com label
- **Card**: Container visual para conteúdo
- **Badge**: Indicador de status/colorido

## Exemplos de Uso

### Button
```tsx
import { Button } from './Button';
<Button variant="primary">Salvar</Button>
```

### Input
```tsx
import { Input } from './Input';
<Input label="Nome" placeholder="Digite seu nome" />
```

### Card
```tsx
import { Card } from './Card';
<Card>Conteúdo do card</Card>
```

### Badge
```tsx
import { Badge } from './Badge';
<Badge color="success">Ativo</Badge>
```

### Exemplo de uso dos tokens diretamente
```tsx
import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';
import { typography } from '../tokens/typography';

<button
  style={{
    background: colors.primary,
    padding: `${spacing.sm} ${spacing.md}`,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSize.md,
  }}
>
  Exemplo
</button>
```
