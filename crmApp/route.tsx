import { Route, Routes } from 'react-router-dom';
import React, { Suspense } from 'react';

const Loading = () => <div className='posRelative cl loaderMinHeight initialLoader'></div>;

const Dashboard = React.lazy(() => import('@/features/dashboard'));
const Tasks = React.lazy(() => import('@/features/tasks'));
const Leads = React.lazy(() => import('@/features/leads'));
const Clients = React.lazy(() => import('@/features/clients'));
const CreateTaskForm = React.lazy(() => import('@/features/tasks/createTaskForm')); 
const ViewTask = React.lazy(() => import('@/features/tasks/viewTask')); 

const CrmRoutes = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/leads' element={<Leads />} />
        <Route path='/clients' element={<Clients />} />
        
        <Route path='/tasks/*' element={<Tasks />}>
          <Route path='create' element={<CreateTaskForm />} />
          <Route path='view' element={<ViewTask />} />

        </Route>

      </Routes>
    </Suspense>
  );
};

export default CrmRoutes;