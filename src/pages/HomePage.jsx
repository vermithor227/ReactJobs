import Hero from "../componentes/Hero"
import HomeCards from "../componentes/HomeCards"
import JobListings from "../componentes/JobListings"
import ViewAlljobs from "../componentes/ViewAlljobs"

const HomePage = () => {
  return (
    <>
        <Hero />
        <HomeCards />
        <JobListings isHome={true} />
        <ViewAlljobs />
    </>
  )
}

export default HomePage