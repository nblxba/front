import { Route, Routes } from 'react-router-dom';
import SidebarMenu from './components/SidebarMenu/SidebarMenu';
import Indexator from './pages/Indexator/Indexator';
import Dex from './pages/Dex/Dex';
import Header from './components/Header/Header';

function App() {
	return (
		<div className="app">
			<SidebarMenu />

			<div className="wrapper">
				<Header />

				<div className="page-content">
					<Routes>
						<Route path="/indexator" element={<Indexator />} />
						<Route path="/indexator/:address" element={<Indexator />} />
						<Route path="/dex" element={<Dex />} />
						<Route path="/dex/:address" element={<Dex />} />
					</Routes>
				</div>
			</div>
		</div>
	);
}

export default App;
