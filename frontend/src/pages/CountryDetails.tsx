import { gql, useQuery } from "@apollo/client";
import { useParams, Link } from "react-router-dom";

const GET_COUNTRY = gql`
  query ($code: String!) {
    country(code: $code) {
      name
      code
      emoji
      continent {
        name
      }
    }
  }
`;

export default function CountryDetails() {
  const { code } = useParams();
  const { data, loading, error } = useQuery(GET_COUNTRY, { variables: { code } });

  if (loading)
    return (
        <p>Chargement...</p>
    );

  if (error)
    return (
        <p className="text-red-500">
          Erreur : {error.message}
        </p>
    );

  const country = data.country;

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <div className="shadow-xl rounded-xl p-10 w-full max-w-md border">
        <Link
          to="/"
          className="text-blue-600 items-center mb-4"
        >
          Retour à la liste
        </Link>

        <div className="flex flex-col items-center text-center mb-6">
          <span className="text-7xl mb-3">{country.emoji}</span>
          <h1 className="text-3xl font-bold">{country.name}</h1>
          <p>
            {country.code}
          </p>
        </div>

        <div className="divide-y divide-gray-200">
          <div className="py-3 flex justify-between">
            <span>Nom du pays</span>
            <span>{country.name}</span>
          </div>
          <div className="py-3 flex justify-between">
            <span>Code ISO</span>
            <span>{country.code}</span>
          </div>
          <div className="py-3 flex justify-between">
            <span>Continent</span>
            <span>{country.continent?.name ?? "Non renseigné"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
