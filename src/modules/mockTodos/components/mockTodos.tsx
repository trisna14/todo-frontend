import { useMockTodos } from "../hooks/useMockTodos";

export const MockTodos = () => {
	const { data, isLoading } = useMockTodos();

	console.log(isLoading);

	if (isLoading) {
		return <div className="text-4xl animate-pulse">Loading Mock Todos...</div>;
	}

	return (
		<div>
			<div>
				{data?.map((todo) => {
					return (
						<div key={todo.id}>
							<div>{todo.title}</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};
