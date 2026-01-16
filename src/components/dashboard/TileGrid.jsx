
import React from 'react';
import Tile from './Tile';
import { tilesConfig } from '../../config/dashboard/tiles.config';

const TileGrid = ({ onNavigate }) => {
  return (
    <div className="space-y-12">
      {tilesConfig.sections.map((section) => (
        <div key={section.id}>
          {/* Section Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {section.title}
            </h2>
            <p className="text-gray-600">
              {section.description}
            </p>
          </div>

          {/* Tiles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {section.tiles.map((tile) => (
              <Tile
                key={tile.id}
                Icon={tile.icon}
                title={tile.title}
                description={tile.description}
                buttonText={tile.buttonText}
                buttonVariant={tile.buttonVariant}
                onAction={() => onNavigate(tile.action)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TileGrid;