# React Native Drawer Animation Challenge

## 📹 Demo


![tony-frontend-challenge-gif](./tony-frontend-challenge.gif)
[tony-frontend-challenge-video](./tony-frontend-challenge-gerald.mp4)


---

## 🎨 Design System Architecture

### Token Structure

**`src/design-system/tokens.ts`**

Organized in hierarchical categories:

#### Colors

- **Primary/Secondary palettes**: Brand colors with light/dark variants
- **Semantic colors**: Background, text, borders
- **Feedback colors**: Success, warning, error, info

#### Spacing Scale

Consistent spacing units (`xs` to `3xl`) based on 4px grid system:

```typescript
spacing = { xs: 4, sm: 8, md: 12, base: 16, lg: 24, xl: 32, "2xl": 48, "3xl": 64 }
```

#### Typography

- Font sizes (12-30px scale)
- Font weights (regular to bold)
- Line heights and letter spacing

#### Borders & Shadows

- Border radius scale (none to full)
- Elevation shadows (sm to xl)

### Layout Components

#### **Stack Component** (`src/design-system/layout/Stack.tsx`)

Flexbox abstraction for common layout patterns:

**Props**:

- `direction`: `row` | `column`
- `gap`: Token-based spacing or custom number
- `align`: Flexbox alignment
- `justify`: Flexbox justification
- `wrap`: Enable flex wrapping

**Benefits**:

- Eliminates repetitive flexbox boilerplate
- Type-safe spacing through design tokens
- Composable with native View props

**Example**:

```tsx
<Stack direction="row" gap="sm" align="center">
  <Icon />
  <Heading>Title</Heading>
</Stack>
```

#### **Box & Card Components**

- **Box**: Generic container with padding/margin tokens
- **Card**: Elevated surface with shadows and borders

### Typography Components

#### **Heading, Subheading, Text**

Type-safe text components with design system integration:

**Props**:

- `color`: Semantic color names (`primary`, `secondary`, `muted`, `inverse`)
- `weight`: Typography scale (`regular`, `medium`, `semibold`, `bold`)
- `align`: Text alignment

**Smart defaults**: Heading uses `2xl` size, bold weight, tight line-height automatically.

---

## 🔄 Tilt Animation Implementation

### Core Concept

The drawer animation creates a 3D perspective effect by:

1. **Rotating** the main content (-10 degrees on Z-axis)
2. **Translating** horizontally to prevent edge clipping
3. **Rounding** corners for polished appearance
4. **Animating** safe area to maintain consistent spacing

### Mathematical Approach

**Problem**: When rotating content, edges extend beyond screen bounds.

**Solution**: Calculate horizontal displacement using trigonometry:

```typescript
const TILT_ANGLE_DEGREES = 10
const TILT_ANGLE_RADIANS = (TILT_ANGLE_DEGREES * Math.PI) / 180

// Screen height rotation creates horizontal displacement
const horizontalDisplacement = (height / 2) * Math.sin(TILT_ANGLE_RADIANS)
```

**Why `height / 2`?**
Rotation pivot is screen center. Half-height represents distance from pivot to edge.

### Animation Logic (`DrawerLayout` component)

**Key Hook**: `useDrawerProgress()`

- Provided by React Navigation Drawer
- Returns animated value: `0` (closed) → `1` (open)
- Drives all interpolations synchronously

**Animated Properties**:

```typescript
const animatedTiltStyle = useAnimatedStyle(() => {
  // Rotation: 0° → -10°
  const rotateZ = interpolate(progress.value, [0, 1], [0, -TILT_ANGLE_DEGREES])

  // Horizontal shift: 0 → calculated displacement
  const marginLeft = interpolate(progress.value, [0, 1], [0, horizontalDisplacement])

  // Corner rounding: 0 → 20px
  const borderRadius = interpolate(progress.value, [0, 1], [0, borders.radius["2xl"]])

  // Top margin: 0 → 50px (3xl spacing - offset)
  const marginTop = interpolate(progress.value, [0, 1], [0, spacing["3xl"] - 14])

  return { transform: [{ rotateZ: `${rotateZ}deg` }], marginLeft, marginTop, borderRadius }
})
```

**Safe Area Compensation**:

```typescript
const animatedSafeAreaInsets = useAnimatedStyle(() => ({
  // Animate top inset to prevent content jump
  top: interpolate(progress.value, [0, 1], [0, safeAreaInsets.top]),
}))
```

Applied to background view behind drawer, creating seamless dark reveal.

### Visual Layers

**Layer Stack** (bottom → top):

1. **Background Layer**: Dark background with animated safe area
2. **Drawer Content**: Fixed position drawer menu
3. **Main Content**: Animated rotating screen with z-index: 1

**Perspective Effect**:

- Drawer appears "behind" main content
- Main content "floats" forward when drawer opens
- Dark background creates depth
