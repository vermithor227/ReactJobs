import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router'
import HomePage from './pages/HomePage';
import MainLayout from './layouts/MainLayout';
import JobsPage from './pages/JobsPage';
import JobPage, { JobLoader } from './pages/JobPage';
import NotFaoundPage from './pages/NotFaoundPage';
import AddJobPage from './pages/AddJobPage';


const App = () => {

  const addJob = async (newJob) => {
    const res = await fetch('/api/jobs', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newJob),
    })
    return
  }

  const deleteJob = async (id) => {
    const res = await fetch(`/api/jobs/${id}`,{
      method: 'DELETE'
    })
    return 
  }

  const updateJob = async (Job) => {
    await fetch(`/api/jobs/${job.id}`, {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(Job),
    })
    return
  }

    const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout/>} >
        <Route index element={<HomePage/>}/>
        <Route path='jobs' element={<JobsPage/>}/>
        <Route path='add-job' element={<AddJobPage addJobSubmit={addJob} />}/>
        <Route path='jobs/:id' element={<JobPage deleteJob={deleteJob}/>} loader={JobLoader}/>
        <Route path='edit-job/:id' element={<EditjobPage updateJobSubmit={updateJob} />} loader={JobLoader}/>
        <Route path='*' element={<NotFaoundPage/>}/>
      </Route>

    )
  );

  return <RouterProvider router={router}/>
}
 
export default App