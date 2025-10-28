import { gql, useQuery, useMutation } from "@apollo/client";
import { useState } from "react";

const GET_COUNTRIES = gql`
  query {
    countries {
      id
      code
      name
      emoji
    }
  }
`;

const ADD_COUNTRY = gql`
  mutation ($data: NewCountryInput!) {
    addCountry(data: $data) {
      id
      code
      name
      emoji
    }
  }
`;

export default function Home() {
  const { data, loading, error } = useQuery(GET_COUNTRIES);
  const [form, setForm] = useState({ code: "", name: "", emoji: "" });

  const [addCountry, { error: addError }] = useMutation(
    ADD_COUNTRY,
    {
      update(cache, { data: { addCountry } }) {
        cache.modify({
          fields: {
            countries(existing = []) {
              return [...existing, addCountry];
            },
          },
        });
      },
    }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code || !form.name || !form.emoji) return;

    await addCountry({
      variables: {
        data: {
          code: form.code.toUpperCase(),
          name: form.name,
          emoji: form.emoji,
        },
      },
    });

    setForm({ code: "", name: "", emoji: "" });
  };

  if (loading) return <p className="text-center p-6">chargement des données...</p>;
  if (error)
    return (
      <p className="text-center text-red-500 p-6">
        Erreur : {error.message}
      </p>
    );

  return (
    <div className="p-8 flex flex-col items-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl">
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Pays enregistrés
          </h2>
          <div className="grid gap-3 max-h-[70vh] overflow-y-auto pr-2">
            {data.countries.map((country: any) => (
              <a
                key={country.code}
                href={`/country/${country.code}`}
                className="flex items-center justify-between border rounded-lg p-3 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{country.emoji}</span>
                  <span className="font-medium text-gray-800">
                    {country.name}
                  </span>
                </div>
                <span className="text-gray-400 text-sm">{country.code}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
            Ajouter un nouveau pays
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1">
                Code du pays
              </label>
              <input
                type="text"
                placeholder="ex: FR"
                maxLength={3}
                value={form.code}
                onChange={(e) =>
                  setForm({ ...form, code: e.target.value.toUpperCase() })
                }
                className="w-full border rounded-lg p-2"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1">
                Nom du pays
              </label>
              <input
                type="text"
                placeholder="ex: France"
                maxLength={50}
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="w-full border rounded-lg p-2"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1">
                Emoji du drapeau
              </label>
              <input
                type="text"
                placeholder="🇫🇷"
                maxLength={4}
                value={form.emoji}
                onChange={(e) =>
                  setForm({ ...form, emoji: e.target.value })
                }
                className="w-full border rounded-lg p-2"
                required
              />
            </div>

            <button
              type="submit"
              className="mt-2 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700"
            >
              Ajouter le pays
            </button>

            {addError && (
              <p className="text-red-500 text-sm text-center">
                Erreur : {addError.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
