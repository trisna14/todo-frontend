import { Loader } from "lucide-react";
import { useProfile } from "../hooks/useProfile";

export const Profile = () => {
	const { data, isLoading } = useProfile();

	if (isLoading) {
		return <Loader className="animate-spin" />;
	}

	return <div>{data.data.email}</div>;
};
