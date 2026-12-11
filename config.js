// Blank Label · collegamento al gestionale (già compilato, non serve toccarlo)
window.BLANK_CONFIG = {
  supabaseUrl: 'https://quspenfpioufpltnwfod.supabase.co',
  supabaseAnonKey: 'sb_publishable_s4tLtR5xJBtN4quwGGUtcg_gDDhtExI',  // chiave pubblica: è fatta per stare nel sito
  table: 'prodotti_sito',        // vista creata da supabase-setup.sql
  photoBucket: 'photos',         // le foto caricate dal gestionale
  requestsTable: 'richieste',    // dove arrivano i messaggi di "Contattaci"
  columns: {
    id: 'id', brand: 'marca', name: 'nome', category: 'categoria', size: 'taglia',
    condition: 'condizioni', price: 'prezzo', description: 'descrizione',
    photo: 'foto', sold: 'venduto', published: '', created: 'updated_at'
  }
};
