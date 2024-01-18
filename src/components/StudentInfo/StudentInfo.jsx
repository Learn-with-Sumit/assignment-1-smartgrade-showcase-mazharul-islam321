import StudentInfoHeader from "./StudentInfoHeader";
import StudentTable from "./StudentTable/StudentTable";

const StudentInfo = () => {
	return (
		<section className="py-24 lg:pt-[120px] lg:pb-28">
			<div className="container mx-auto">
				<StudentInfoHeader />
				<StudentTable />
			</div>
		</section>
	);
};

export default StudentInfo;
