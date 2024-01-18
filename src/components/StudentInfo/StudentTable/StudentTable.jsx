import TableBody from "./TableBody";
import TableHeader from "./TableHeader";

const StudentTable = () => {
	return (
		<div className="max-w-[848px] mx-auto overflow-auto">
			<table className="w-full">
				<TableHeader />
				<TableBody />
			</table>
		</div>
	);
};

export default StudentTable;
