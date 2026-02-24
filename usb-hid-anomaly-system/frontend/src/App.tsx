import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import DeviceDashboard from './components/DeviceDashboard';

const App: React.FC = () => {
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={DeviceDashboard} />
        {/* Additional routes can be added here */}
      </Switch>
    </Router>
  );
};

export default App;