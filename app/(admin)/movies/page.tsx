'use client';

import { useEffect, useRef, useState } from 'react';
import { Film, ImagePlus, RotateCcw, Star, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/toast';
import { createMovie, MOVIE_GENRES, type MovieGenre } from '@/lib/addmovies';

const formatGenreLabel = (genre: MovieGenre) =>
	genre
		.split('_')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');

const Movies = () => {
	const [movieName, setMovieName] = useState('');
	const [description, setDescription] = useState('');
	const [director, setDirector] = useState('');
	const [selectedGenres, setSelectedGenres] = useState<MovieGenre[]>([]);
	const [price, setPrice] = useState('');
	const [rating, setRating] = useState('');
	const [releaseDate, setReleaseDate] = useState('');
	const [image, setImage] = useState<File | null>(null);
	const [previewUrl, setPreviewUrl] = useState<string | null>(null);
	const [banner, setBanner] = useState<File | null>(null);
	const [bannerPreviewUrl, setBannerPreviewUrl] = useState<string | null>(null);
	const [error, setError] = useState('');
	const [submitting, setSubmitting] = useState(false);

	const fileInputRef = useRef<HTMLInputElement>(null);
	const bannerInputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		if (!image) {
			setPreviewUrl(null);
			return;
		}

		const objectUrl = URL.createObjectURL(image);
		setPreviewUrl(objectUrl);

		return () => {
			URL.revokeObjectURL(objectUrl);
		};
	}, [image]);

	useEffect(() => {
		if (!banner) {
			setBannerPreviewUrl(null);
			return;
		}

		const objectUrl = URL.createObjectURL(banner);
		setBannerPreviewUrl(objectUrl);

		return () => {
			URL.revokeObjectURL(objectUrl);
		};
	}, [banner]);

	const clearError = () => {
		if (error) setError('');
	};

	const handleMovieNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setMovieName(e.target.value);
		clearError();
	};

	const handleDirectorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setDirector(e.target.value);
		clearError();
	};

	const handleDescriptionChange = (
		e: React.ChangeEvent<HTMLTextAreaElement>,
	) => {
		setDescription(e.target.value);
		clearError();
	};

	const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const val = e.target.value;
		if (val === '' || /^\d*\.?\d{0,2}$/.test(val)) {
			setPrice(val);
			clearError();
		}
	};

	const handleRatingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const val = e.target.value;
		if (val === '') {
			setRating('');
			clearError();
			return;
		}

		const parsed = Number(val);
		if (
			!Number.isNaN(parsed) &&
			parsed >= 0 &&
			parsed <= 10 &&
			/^\d*\.?\d?$/.test(val)
		) {
			setRating(val);
			clearError();
		}
	};

	const handleReleaseDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setReleaseDate(e.target.value);
		clearError();
	};

	const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;

		if (!file.type.startsWith('image/')) {
			setError('Please select a valid image file.');
			return;
		}

		setImage(file);
		clearError();
	};

	const handleRemoveImage = () => {
		setImage(null);
		if (fileInputRef.current) {
			fileInputRef.current.value = '';
		}
	};

	const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;

		if (!file.type.startsWith('image/')) {
			setError('Please select a valid banner image file.');
			return;
		}

		setBanner(file);
		clearError();
	};

	const handleRemoveBanner = () => {
		setBanner(null);
		if (bannerInputRef.current) {
			bannerInputRef.current.value = '';
		}
	};

	const handleGenreToggle = (genre: MovieGenre) => {
		setSelectedGenres((prev) =>
			prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
		);
		clearError();
	};

	const handleReset = () => {
		setMovieName('');
		setDescription('');
		setDirector('');
		setSelectedGenres([]);
		setPrice('');
		setRating('');
		setReleaseDate('');
		handleRemoveImage();
		handleRemoveBanner();
		setError('');
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!movieName.trim()) {
			setError('Movie name is required.');
			return;
		}

		const numericPrice = Number(price);
		if (!price.trim() || Number.isNaN(numericPrice) || numericPrice < 0) {
			setError('Please enter a valid ticket price.');
			return;
		}

		if (rating.trim()) {
			const numericRating = Number(rating);
			if (
				Number.isNaN(numericRating) ||
				numericRating < 0 ||
				numericRating > 10
			) {
				setError('Rating must be between 0 and 10.');
				return;
			}
		}

		setSubmitting(true);
		setError('');

		try {
			await createMovie({
				name: movieName,
				description,
				director,
				genre: selectedGenres,
				price: numericPrice,
				rating: rating.trim() ? Number(rating) : null,
				releaseDate,
				image,
				banner,
			});

			toast.add({
				title: 'Movie added',
				description: `"${movieName.trim()}" has been saved.`,
				type: 'success',
			});
			handleReset();
		} catch (err) {
			const message = err instanceof Error ? err.message : 'Failed to save movie.';
			setError(message);
			toast.add({
				title: 'Save failed',
				description: message,
				type: 'error',
			});
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
			<div className="mb-6 flex flex-col gap-1">
				<h1 className="text-2xl font-bold text-[#1A2C50] dark:text-[#F5D061]">Manage Movies</h1>
				<p className="text-sm text-muted-foreground">
					Add a new movie entry matching the{' '}
					<code className="text-xs">public.movies</code> schema.
				</p>
			</div>

			<div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
				{/* Form Card */}
				<Card className="lg:col-span-3">
					<CardHeader>
						<CardTitle>Add New Movie</CardTitle>
						<CardDescription>
							Fill in the movie details and upload a poster image.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form
							onSubmit={handleSubmit}
							className="flex flex-col gap-4">
							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								<div className="flex flex-col gap-1.5">
									<Label htmlFor="moviename">Movie Name *</Label>
									<Input
										id="moviename"
										type="text"
										value={movieName}
										onChange={handleMovieNameChange}
										placeholder="e.g. Interstellar"
									/>
								</div>

								<div className="flex flex-col gap-1.5">
									<Label htmlFor="director">Director</Label>
									<Input
										id="director"
										type="text"
										value={director}
										onChange={handleDirectorChange}
										placeholder="e.g. Christopher Nolan"
									/>
								</div>
							</div>

							<div className="flex flex-col gap-1.5">
								<Label htmlFor="description">Description</Label>
								<textarea
									id="description"
									rows={3}
									value={description}
									onChange={handleDescriptionChange}
									placeholder="Enter movie synopsis..."
									className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
								/>
							</div>

							<div className="flex flex-col gap-2">
								<Label>Genres ({selectedGenres.length} selected)</Label>
								<div className="flex flex-wrap gap-2">
									{MOVIE_GENRES.map((genre) => {
										const isSelected = selectedGenres.includes(genre);
										return (
											<button
												key={genre}
												type="button"
												onClick={() => handleGenreToggle(genre)}
												className={
													isSelected
														? 'cursor-pointer rounded-full bg-[#1A2C50] px-3 py-1 text-xs font-medium text-white transition-colors dark:bg-[#D4AF37] dark:text-[#0B0B0E]'
														: 'cursor-pointer rounded-full border border-input bg-background px-3 py-1 text-xs font-medium text-gray-700 transition-colors hover:bg-muted dark:text-[#E5DFD0]'
												}>
												{formatGenreLabel(genre)}
											</button>
										);
									})}
								</div>
							</div>

							<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
								<div className="flex flex-col gap-1.5">
									<Label htmlFor="price">Ticket Price *</Label>
									<Input
										id="price"
										type="text"
										inputMode="decimal"
										value={price}
										onChange={handlePriceChange}
										placeholder="50000"
									/>
								</div>

								<div className="flex flex-col gap-1.5">
									<Label htmlFor="rating">Rating (0 – 10)</Label>
									<Input
										id="rating"
										type="text"
										inputMode="decimal"
										value={rating}
										onChange={handleRatingChange}
										placeholder="8.7"
									/>
								</div>

								<div className="flex flex-col gap-1.5">
									<Label htmlFor="releaseDate">Release Date</Label>
									<Input
										id="releaseDate"
										type="date"
										value={releaseDate}
										onChange={handleReleaseDateChange}
									/>
								</div>
							</div>

							<div className="flex flex-col gap-1.5">
								<Label htmlFor="poster">Poster Image</Label>
								<div className="flex items-center gap-2">
									<Input
										ref={fileInputRef}
										id="poster"
										type="file"
										accept="image/*"
										onChange={handleImageChange}
										className="cursor-pointer"
									/>
									{image && (
										<Button
											type="button"
											variant="outline"
											size="icon"
											onClick={handleRemoveImage}
											aria-label="Remove image">
											<Trash2 className="h-4 w-4 text-red-500" />
										</Button>
									)}
								</div>
								{image && (
									<p className="text-xs text-muted-foreground">
										Selected: {image.name} ({(image.size / 1024).toFixed(1)} KB)
									</p>
								)}
							</div>

							<div className="flex flex-col gap-1.5">
								<Label htmlFor="banner">Banner Image</Label>
								<div className="flex items-center gap-2">
									<Input
										ref={bannerInputRef}
										id="banner"
										type="file"
										accept="image/*"
										onChange={handleBannerChange}
										className="cursor-pointer"
									/>
									{banner && (
										<Button
											type="button"
											variant="outline"
											size="icon"
											onClick={handleRemoveBanner}
											aria-label="Remove banner">
											<Trash2 className="h-4 w-4 text-red-500" />
										</Button>
									)}
								</div>
								{banner && (
									<p className="text-xs text-muted-foreground">
										Selected: {banner.name} ({(banner.size / 1024).toFixed(1)} KB)
									</p>
								)}
								{bannerPreviewUrl && (
									<div className="mt-1 aspect-[16/5] w-full overflow-hidden rounded-lg border bg-muted">
										<img
											src={bannerPreviewUrl}
											alt="Banner preview"
											className="h-full w-full object-cover"
										/>
									</div>
								)}
							</div>

							{error && (
								<p className="rounded-md bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
									{error}
								</p>
							)}

							<div className="mt-2 flex items-center gap-3">
								<Button
									type="submit"
									disabled={submitting}
									className="bg-[#1A2C50] text-white hover:bg-[#14223E] dark:bg-[#D4AF37] dark:text-[#0B0B0E] dark:hover:bg-[#E5C158]">
									{submitting ? 'Saving...' : 'Add Movie'}
								</Button>
								<Button
									type="button"
									variant="outline"
									onClick={handleReset}>
									<RotateCcw className="h-4 w-4" />
									Reset
								</Button>
							</div>
						</form>
					</CardContent>
				</Card>

				{/* Live Preview Card */}
				<Card className="lg:col-span-2">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<Film className="h-4 w-4 text-[#1A2C50]" />
							Live Preview
						</CardTitle>
						<CardDescription>How this movie card will appear</CardDescription>
					</CardHeader>
					<CardContent className="flex flex-col gap-4">
						<div className="flex aspect-[2/3] w-full items-center justify-center overflow-hidden rounded-xl bg-muted">
							{previewUrl ? (
								<img
									src={previewUrl}
									alt={movieName || 'Movie preview'}
									className="h-full w-full object-cover"
								/>
							) : (
								<div className="flex flex-col items-center gap-2 text-muted-foreground">
									<ImagePlus className="h-8 w-8" />
									<span className="text-xs">No poster selected</span>
								</div>
							)}
						</div>

						<div className="flex flex-col gap-1.5">
							<div className="flex items-center justify-between gap-2">
								<h2 className="line-clamp-1 text-lg font-bold text-gray-900">
									{movieName.trim() || 'Movie Title'}
								</h2>
								{rating && (
									<Badge
										variant="secondary"
										className="shrink-0 gap-1">
										<Star className="h-3 w-3 fill-amber-400 text-amber-400" />
										{rating}
									</Badge>
								)}
							</div>

							{director.trim() && (
								<p className="text-xs text-muted-foreground">
									Directed by {director}
								</p>
							)}

							{description.trim() && (
								<p className="line-clamp-3 text-xs text-gray-600">
									{description}
								</p>
							)}

							<div className="mt-1 flex items-center justify-between text-xs font-medium text-[#1A2C50]">
								<span>
									{price ? `Rp ${Number(price).toLocaleString()}` : 'Rp 0'}
								</span>
								{releaseDate && (
									<span className="text-muted-foreground">{releaseDate}</span>
								)}
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

export default Movies;
