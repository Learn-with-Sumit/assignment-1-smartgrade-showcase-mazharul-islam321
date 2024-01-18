import Banner from "./components/Banner";
import Footer from "./components/Footer";
import Header from "./components/Header";
import StudentInfo from "./components/StudentInfo/StudentInfo";

function App() {
	return (
		<div className="bg-[#172227] font-[Inter] text-white">
			<Header />
			<Banner />
			<StudentInfo />
			<Footer />
		</div>
	);
}

export default App;
