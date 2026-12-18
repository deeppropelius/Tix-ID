'use client';

import React, { useState } from 'react';
import { ImagePlus, Newspaper, RotateCcw, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import FloatLabelInput, {
	FloatLabelTextarea,
} from '@/components/ui/floatlabelinput';
import { getMoviePosterUrl } from '@/lib/addmovies';
import { searchMovies } from '@/lib/searchmovies';

interface MovieOption {
	id: string;
	name: string;
	image_path: string | null;
}

const News = () => {
	const [searchMovie, setSearchMovie] = useState('');
	const [movies, setMovies] = useState<MovieOption[]>([]);
	const [selectedMovieId, setSelectedMovieId] = useState('');
	const [movieName, setMovieName] = useState('');
	const [moviePoster, setMoviePoster] = useState('');
	const [headline, setHeadline] = useState('');
	const [newsDescription, setNewsDescription] = useState('');
	const [authorName, setAuthorName] = useState('');
	const [error, setError] = useState('');

	const clearError = () => {
		if (error) setError('');
	};

	const handleAuthorName = (e: React.ChangeEvent<HTMLInputElement>) => {
		setAuthorName(e.target.value);
		clearError();
	};

	const handleHeadline = (e: React.ChangeEvent<HTMLInputElement>) => {
		setHeadline(e.target.value);
		clearError();
	};

	const handleNewsDescription = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		setNewsDescription(e.target.value);
		clearError();
	};

	const handleSearchMovieName = async (name: string) => {
		setSearchMovie(name);
		clearError();

		if (!name.trim()) {
			setMovies([]);
			return;
		}

		const results = await searchMovies<MovieOption>(
			['id', 'name', 'image_path'],
			name,
		);
		setMovies(results);
	};

	const handleSelectMovie = (movie: MovieOption) => {
		setSelectedMovieId(movie.id);
		setSearchMovie(movie.name);
		setMovieName(movie.name);
		setMoviePoster(movie.image_path ?? '');
		setMovies([]);
		clearError();
	};

	const handleReset = () => {
		setSearchMovie('');
		setMovies([]);
		setSelectedMovieId('');
		setMovieName('');
		setMoviePoster('');
		setHeadline('');
		setNewsDescription('');
		setAuthorName('');
		setError('');
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (!selectedMovieId) {
			setError('Please search and select a movie.');
			return;
		}
		if (!headline.trim() || !newsDescription.trim() || !authorName.trim()) {
			setError('Please fill in headline, description, and author name.');
			return;
		}
	};

	return (
		<div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
			<div className="mb-6 flex flex-col gap-1">
				<h1 className="text-2xl font-bold text-[#1A2C50] dark:text-[#F5D061]">
					Manage News for Movies
				</h1>
				<p className="text-sm text-muted-foreground">
					Add a news entry matching the{' '}
					<code className="text-xs">public.news</code> schema.
				</p>
			</div>

			<div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
				{/* Form Card */}
				<Card className="lg:col-span-3">
					<CardHeader>
						<CardTitle>Add Movie News</CardTitle>
						<CardDescription>
							Search for a movie and write the news article details.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="flex flex-col gap-5">
							{/* Search Movie with Floating Dropdown */}
							<div className="relative">
								<div className="flex items-center gap-2">
									<Search className="h-4 w-4 shrink-0 text-muted-foreground" />
									<FloatLabelInput
										label="Search Movie"
										type="text"
										value={searchMovie}
										onChange={(e) => handleSearchMovieName(e.target.value)}
									/>
								</div>

								{movies.length > 0 && (
									<div className="absolute right-0 left-6 z-20 mt-1.5 max-h-64 overflow-y-auto rounded-lg border bg-white shadow-lg dark:border-[#D4AF37]/30 dark:bg-[#141419]">
										{movies.map((movie) => (
											<button
												key={movie.id}
												type="button"
												onClick={() => handleSelectMovie(movie)}
												className="flex w-full cursor-pointer items-center gap-3 border-b border-gray-100 p-2.5 text-left transition-colors last:border-b-0 hover:bg-gray-50 dark:border-[#D4AF37]/15 dark:hover:bg-[#1E1E27]">
												<img
													src={getMoviePosterUrl(movie.image_path)}
													alt={movie.name}
													className="h-12 w-9 shrink-0 rounded object-cover"
												/>
												<span className="truncate text-sm font-medium text-gray-900 dark:text-[#F5F3EE]">
													{movie.name}
												</span>
											</button>
										))}
									</div>
								)}
							</div>

							<FloatLabelInput
								label="Selected Movie"
								type="text"
								value={movieName}
								onChange={(e) => setMovieName(e.target.value)}
							/>

							<FloatLabelInput
								label="Headline"
								type="text"
								value={headline}
								onChange={handleHeadline}
							/>

							<FloatLabelTextarea
								label="News Description"
								rows={4}
								value={newsDescription}
								onChange={handleNewsDescription}
							/>

							<FloatLabelInput
								label="Author Name"
								type="text"
								value={authorName}
								onChange={handleAuthorName}
							/>

							{error && (
								<p className="rounded-md bg-red-50 px-3 py-2 text-xs font-medium text-red-600 dark:bg-red-950/40 dark:text-red-400">
									{error}
								</p>
							)}

							<div className="mt-1 flex items-center gap-3">
								<Button
									type="submit"
									className="bg-[#1A2C50] text-white hover:bg-[#14223E] dark:bg-[#D4AF37] dark:text-[#0B0B0E] dark:hover:bg-[#E5C158]">
									Publish News
								</Button>
								<Button type="button" variant="outline" onClick={handleReset}>
									<RotateCcw className="h-4 w-4" />
									Reset
								</Button>
							</div>
						</form>
					</CardContent>
				</Card>

				<Card className="lg:col-span-2">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<Newspaper className="h-4 w-4 text-[#1A2C50] dark:text-[#F5D061]" />
							Live Preview
						</CardTitle>
						<CardDescription>How this news card will appear</CardDescription>
					</CardHeader>
					<CardContent className="flex flex-col gap-3">
						<div className="flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-xl bg-muted dark:border dark:border-[#D4AF37]/20">
							{moviePoster ? (
								<img
									src={getMoviePosterUrl(moviePoster)}
									alt={movieName || 'Movie preview'}
									className="h-full w-full object-cover"
								/>
							) : (
								<div className="flex flex-col items-center gap-2 text-muted-foreground">
									<ImagePlus className="h-8 w-8" />
									<span className="text-xs">Select a movie to preview image</span>
								</div>
							)}
						</div>

						<div className="flex items-center gap-2">
							<span className="inline-block rounded border border-gray-300 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:border-[#D4AF37]/40 dark:bg-[#141419] dark:text-[#F5D061]">
								Spotlight
							</span>
							{movieName && (
								<span className="truncate text-xs font-medium text-muted-foreground">
									{movieName}
								</span>
							)}
						</div>

						<h3 className="line-clamp-2 text-lg leading-snug font-semibold text-gray-900 dark:text-[#F5F3EE] capitalize">
							{headline.trim() || 'News Headline'}
						</h3>

						{newsDescription.trim() && (
							<p className="line-clamp-3 text-xs text-gray-600 dark:text-[#A69F8E]">
								{newsDescription}
							</p>
						)}

						<p className="text-xs text-gray-500 dark:text-[#A69F8E]">
							Today | {authorName.trim() || 'TIX ID'}
						</p>
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

export default News;
