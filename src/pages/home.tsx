import NavBar from "../components/Navbar"
import Hero from "../components/Hero"
import Story from "../components/Story"
import Community from "../components/Community"
import Footer from "../components/Footer"

interface MainPageProps {
  motionEnabled: boolean
  motionToggleDisabled: boolean
  onToggleMotion: () => void
}

const MainPage = ({ motionEnabled, motionToggleDisabled, onToggleMotion }: MainPageProps) => {
  return (
    <>
      <NavBar
        motionEnabled={motionEnabled}
        motionToggleDisabled={motionToggleDisabled}
        onToggleMotion={onToggleMotion}
      />
      <main className="relative bg-transparent">
        <Hero />
        <Story />
        <Community />
        <Footer />
      </main>
    </>
  )
}

export default MainPage
