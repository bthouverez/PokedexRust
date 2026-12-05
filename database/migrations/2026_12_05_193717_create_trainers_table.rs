use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("trainers", |table| {
            table.id();
            table.string("name");
            table.boolean("genre");
            table.integer("level");
            table.string("image").nullable();
            table.timestamps();
        })
        .await
}
