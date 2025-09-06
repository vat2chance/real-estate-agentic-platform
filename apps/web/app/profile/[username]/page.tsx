import UserProfile from '../../components/UserProfile'

export async function generateStaticParams() {
  return [
    { username: 'sarah-johnson' },
    { username: 'michael-chen' },
    { username: 'emily-rodriguez' },
    { username: 'david-kim' }
  ]
}

export default function UserProfilePage({ params }: { params: { username: string } }) {
  return <UserProfile username={params.username} />
}
