type ProfileCardProps = {
    name: string;
    job: string;
    image?: string;
}

const ProfileCard = ({ name, job, image }: ProfileCardProps) => {
    return (
        <div className="p-4 bg-white shadow-md rounded text-center">
            {image && (
                <img src={image} alt={name} className="w-24 h-24 mx-auto rounded-full object-cover mb-3" />
            )}
            <h2 className="text-xl font-semibold text-gray-700">{name}</h2>
            <p className="text-gray-500">{job}</p>
        </div>
    );
}

export default ProfileCard;