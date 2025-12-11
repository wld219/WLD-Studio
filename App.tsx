import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import Reviews from './pages/Reviews';
import Resources from './pages/Resources';
import Profile from './pages/Profile';
import About from './pages/About';
import Auth from './pages/Auth';
import { UserProvider, useUser } from './UserContext';

const ProtectedApp: React.FC = () => {
    const { currentUser } = useUser();

    if (!currentUser) {
        return <Auth />;
    }

    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<About />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/reviews" element={<Reviews />} />
                    <Route path="/resources" element={<Resources />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Layout>
        </Router>
    );
}

const App: React.FC = () => {
  return (
    <UserProvider>
        <ProtectedApp />
    </UserProvider>
  );
};

export default App;