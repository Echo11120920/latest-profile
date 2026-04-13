import { Navigate, Route, Routes } from 'react-router-dom'
import { AvatarUpdatePage } from './pages/AvatarUpdatePage'
import { EditProfilePage } from './pages/EditProfilePage'
import { HomePage } from './pages/HomePage'
import { PostcardDetailPage } from './pages/PostcardDetailPage'
import { ProfilePage } from './pages/ProfilePage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/profile/edit" element={<EditProfilePage />} />
      <Route path="/profile/edit/avatar" element={<AvatarUpdatePage />} />
      <Route path="/profile/postcard/:id" element={<PostcardDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
