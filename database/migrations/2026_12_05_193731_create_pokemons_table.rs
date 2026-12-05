use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("pokemons", |table| {
            table.id();
            table.foreign_id("pokedex_id").references("pokedex");
            table
                .foreign_id("trainer_id")
                .nullable()
                .constrained()
                .null_on_delete();
            table.float("height");
            table.float("weight");
            table.string("image");
            table.integer("life");
            table.boolean("genre");
            table.timestamp("captured_at");
            table.integer("level");
            table.boolean("is_shiny");
            table.timestamps();
        })
        .await
}
