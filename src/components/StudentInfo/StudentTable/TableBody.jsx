import { Fragment } from "react";
import { studentsData } from "../../../fakeData/fakeData";
import TableBodyContent from "./TableBodyContent";

const TableBody = () => {
	return (
		<tbody>
			{studentsData.map((data) => (
				<Fragment key={data.class}>
					<tr className="bg-white/5">
						<td className="p-5 text-sm md:text-xl" colSpan="4">
							{data.class}
						</td>
					</tr>

					{data.students.map((student) => (
						<TableBodyContent key={student.id} {...student} />
					))}
				</Fragment>
			))}
		</tbody>
	);
};

export default TableBody;
