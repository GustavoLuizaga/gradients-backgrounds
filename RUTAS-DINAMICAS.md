# 🎵 Rutas Dinámicas en React Router

## ¿Qué son las Rutas Dinámicas?

Las **rutas dinámicas** usan **parámetros** en la URL para mostrar contenido diferente basado en ese parámetro.

### Ejemplo:
```
/playlist/rock  → Muestra la playlist de rock
/playlist/pop   → Muestra la playlist de pop
/playlist/jazz  → Muestra la playlist de jazz
```

**Todas usan el mismo componente (`Playlist.jsx`), pero muestran datos diferentes.**

---

## 🔧 Cómo Configurar Rutas Dinámicas

### 1️⃣ Define la ruta en `App.jsx`

```jsx
<Route path="playlist/:nombreMusica" element={<Playlist />} />
```

**Sintaxis:**
- `:nombreMusica` → Parámetro dinámico (puedes usar cualquier nombre)
- El `:` indica que es una variable

### 2️⃣ Extrae el parámetro con `useParams()`

En `Playlist.jsx`:

```jsx
import { useParams } from 'react-router-dom'

function Playlist() {
  const { nombreMusica } = useParams()
  // nombreMusica contendrá "rock", "pop", "jazz", etc.
  
  return <h1>Playlist: {nombreMusica}</h1>
}
```

---

## 📋 Ejemplos de Rutas Dinámicas

### Ruta simple con un parámetro:
```jsx
<Route path="/user/:userId" element={<User />} />
```
- `/user/123` → `userId = "123"`
- `/user/abc` → `userId = "abc"`

### Ruta con múltiples parámetros:
```jsx
<Route path="/user/:userId/post/:postId" element={<Post />} />
```
- `/user/123/post/456` → `userId = "123"`, `postId = "456"`

```jsx
const { userId, postId } = useParams()
```

### Ruta con parámetro opcional:
```jsx
<Route path="/search/:query?" element={<Search />} />
```
- `/search/react` → `query = "react"`
- `/search` → `query = undefined`

### Ruta con comodín (catch-all):
```jsx
<Route path="/docs/*" element={<Docs />} />
```
- `/docs/intro` → Captura todo después de `/docs/`
- `/docs/advanced/hooks` → También lo captura

---

## 🎯 Ejemplo Completo: Sistema de Blog

### App.jsx
```jsx
import { Routes, Route } from 'react-router-dom'
import Blog from './pages/Blog'
import Post from './pages/Post'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<Post />} />
      </Route>
    </Routes>
  )
}
```

### Post.jsx
```jsx
import { useParams } from 'react-router-dom'

function Post() {
  const { slug } = useParams()
  
  // Simula cargar datos del post
  const posts = {
    'como-usar-react': {
      titulo: 'Cómo usar React',
      contenido: 'React es una biblioteca...'
    },
    'introduccion-a-tailwind': {
      titulo: 'Introducción a Tailwind',
      contenido: 'Tailwind es un framework...'
    }
  }
  
  const post = posts[slug]
  
  if (!post) {
    return <h1>Post no encontrado</h1>
  }
  
  return (
    <article>
      <h1>{post.titulo}</h1>
      <p>{post.contenido}</p>
    </article>
  )
}
```

### Blog.jsx
```jsx
import { Link } from 'react-router-dom'

function Blog() {
  return (
    <div>
      <h1>Blog</h1>
      <Link to="/blog/como-usar-react">Cómo usar React</Link>
      <Link to="/blog/introduccion-a-tailwind">Introducción a Tailwind</Link>
    </div>
  )
}
```

---

## 🔗 Navegación con Parámetros

### Usando `<Link>`
```jsx
<Link to={`/playlist/${playlistId}`}>Ver Playlist</Link>
```

### Usando `useNavigate()`
```jsx
import { useNavigate } from 'react-router-dom'

function MyComponent() {
  const navigate = useNavigate()
  
  const goToPlaylist = (id) => {
    navigate(`/playlist/${id}`)
  }
  
  return <button onClick={() => goToPlaylist('rock')}>Ver Rock</button>
}
```

---

## 📊 Otros Hooks Útiles

### `useSearchParams()` - Para query strings
```jsx
import { useSearchParams } from 'react-router-dom'

function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  
  const query = searchParams.get('q') // ?q=react
  const page = searchParams.get('page') // ?page=2
  
  return <h1>Buscando: {query}, Página: {page}</h1>
}
```

**URL:** `/search?q=react&page=2`

### `useLocation()` - Para acceder a la ubicación actual
```jsx
import { useLocation } from 'react-router-dom'

function MyComponent() {
  const location = useLocation()
  
  console.log(location.pathname) // "/playlist/rock"
  console.log(location.search)   // "?sort=asc"
  console.log(location.hash)     // "#top"
}
```

---

## 🎨 Patrones Comunes

### 1. Lista → Detalle
```jsx
// Rutas
<Route path="products" element={<Products />} />
<Route path="products/:id" element={<ProductDetail />} />

// Lista
<Link to={`/products/${product.id}`}>Ver producto</Link>

// Detalle
const { id } = useParams()
```

### 2. Dashboard con tabs
```jsx
<Route path="dashboard" element={<Dashboard />}>
  <Route path="profile" element={<Profile />} />
  <Route path="settings" element={<Settings />} />
  <Route path="stats/:period" element={<Stats />} />
</Route>
```

### 3. Proteger rutas
```jsx
<Route 
  path="admin/:section" 
  element={
    <ProtectedRoute>
      <Admin />
    </ProtectedRoute>
  } 
/>
```

---

## ✅ Buenas Prácticas

1. **Valida los parámetros**: Verifica que existan y sean válidos
```jsx
const { id } = useParams()
if (!id || isNaN(id)) {
  return <NotFound />
}
```

2. **Usa nombres descriptivos**: `:userId`, `:postSlug`, no `:id`, `:param`

3. **Maneja casos de error**: Cuando el parámetro no coincide con datos
```jsx
if (!user) {
  return <UserNotFound />
}
```

4. **Normaliza los parámetros**: Convierte a minúsculas, trim, etc.
```jsx
const { slug } = useParams()
const normalizedSlug = slug.toLowerCase().trim()
```

---

## 🚀 Resumen

| Concepto | Sintaxis | Ejemplo |
|----------|----------|---------|
| Ruta dinámica | `path="/user/:id"` | `/user/123` |
| Múltiples params | `path="/user/:id/post/:postId"` | `/user/1/post/5` |
| Parámetro opcional | `path="/search/:query?"` | `/search` o `/search/react` |
| Extraer params | `useParams()` | `const { id } = useParams()` |
| Query strings | `useSearchParams()` | `?q=react&page=2` |

**¡Ahora puedes crear rutas dinámicas en tu app! 🎉**
